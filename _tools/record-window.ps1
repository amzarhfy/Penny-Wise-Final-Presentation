# Records only the Penny Wise windows (main window + any open dialog of the same process) as timed JPEG frames.
# PrintWindow per window, composited onto the main window's client area, plus the mouse cursor. Other windows
# (Claude, chat apps, taskbar) can never appear. Stops when the file <OutDir>\STOP exists.
# Then run frames-to-video.js to turn the frames into a constant-rate MP4.
param([Parameter(Mandatory)][string]$OutDir, [int]$Fps = 15)
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing @"
using System; using System.Collections.Generic; using System.Diagnostics; using System.Drawing; using System.Drawing.Imaging;
using System.Drawing.Drawing2D; using System.IO; using System.Runtime.InteropServices; using System.Text; using System.Threading;
public static class Rec {
  delegate bool EnumProc(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc p, IntPtr l);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] static extern bool GetClientRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] static extern bool ClientToScreen(IntPtr h, ref POINT p);
  [DllImport("user32.dll")] static extern bool PrintWindow(IntPtr h, IntPtr dc, uint f);
  [DllImport("user32.dll")] static extern bool GetCursorInfo(ref CURSORINFO ci);
  [DllImport("user32.dll")] static extern bool DrawIconEx(IntPtr dc, int x, int y, IntPtr icon, int w, int h, int step, IntPtr brush, int flags);
  [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr h, int attr, out RECT r, int size);
  struct RECT { public int L, T, R, B; }
  struct POINT { public int X, Y; }
  [StructLayout(LayoutKind.Sequential)] struct CURSORINFO { public int cbSize; public int flags; public IntPtr hCursor; public POINT pt; }

  static List<IntPtr> Windows(uint pid) {   // top of z-order first
    var list = new List<IntPtr>();
    EnumWindows((h, l) => { uint p; GetWindowThreadProcessId(h, out p);
      RECT r; GetWindowRect(h, out r);
      if (p == pid && IsWindowVisible(h) && !IsIconic(h) && r.R - r.L > 40 && r.B - r.T > 40) list.Add(h); return true; }, IntPtr.Zero);
    return list;
  }
  static IntPtr FindMain(uint pid) {
    foreach (var h in Windows(pid)) { var sb = new StringBuilder(256); GetWindowText(h, sb, 256); if (sb.ToString().StartsWith("Penny Wise")) return h; }
    return IntPtr.Zero;
  }
  static Bitmap Snap(IntPtr h, out RECT r) {
    GetWindowRect(h, out r);
    var bmp = new Bitmap(r.R - r.L, r.B - r.T, PixelFormat.Format32bppRgb);
    using (var g = Graphics.FromImage(bmp)) { var dc = g.GetHdc(); PrintWindow(h, dc, 2); g.ReleaseHdc(dc); }
    return bmp;
  }
  static bool Light(Bitmap b, int x, int y) { var c = b.GetPixel(x, y); return c.R + c.G + c.B > 300; }
  static Rectangle Card(Bitmap b) {   // bounding box of the light card, scanned along the middle row and column
    int my = b.Height / 2, mx = b.Width / 2, l = 0, rr = b.Width - 1, t = 0, bb = b.Height - 1;
    while (l < mx && !Light(b, l, my)) l++;
    while (rr > mx && !Light(b, rr, my)) rr--;
    while (t < my && !Light(b, mx, t)) t++;
    while (bb > my && !Light(b, mx, bb)) bb--;
    return new Rectangle(l, t, rr - l + 1, bb - t + 1);
  }
  static GraphicsPath Round(Rectangle r, int rad) {
    var p = new GraphicsPath(); int d = rad * 2;
    p.AddArc(r.X, r.Y, d, d, 180, 90); p.AddArc(r.Right - d, r.Y, d, d, 270, 90);
    p.AddArc(r.Right - d, r.Bottom - d, d, d, 0, 90); p.AddArc(r.X, r.Bottom - d, d, d, 90, 90); p.CloseFigure();
    return p;
  }
  public static string Run(int pid, string outDir, int fps) {
    SetProcessDPIAware();
    var enc = Array.Find(ImageCodecInfo.GetImageEncoders(), c => c.MimeType == "image/jpeg");
    var ep = new EncoderParameters(1); ep.Param[0] = new EncoderParameter(System.Drawing.Imaging.Encoder.Quality, 92L);
    var sw = Stopwatch.StartNew(); int n = 0; long interval = 1000 / fps;
    while (!File.Exists(Path.Combine(outDir, "STOP"))) {
      long t0 = sw.ElapsedMilliseconds;
      var main = FindMain((uint)pid);
      if (main != IntPtr.Zero) {
        RECT cr; GetClientRect(main, out cr); var o = new POINT(); ClientToScreen(main, ref o);
        using (var canvas = new Bitmap(cr.R, cr.B, PixelFormat.Format24bppRgb))
        using (var g = Graphics.FromImage(canvas)) {
          var wins = Windows((uint)pid); wins.Reverse();   // bottom first
          foreach (var h in wins) {
            RECT r; using (var b = Snap(h, out r)) {
              if (h == main) { g.DrawImageUnscaled(b, r.L - o.X, r.T - o.Y); continue; }
              // JavaFX dialogs are layered windows: PrintWindow returns their transparent shadow margin as black.
              // Draw only the light card inside, with rounded corners and a soft shadow of our own.
              var src = Rectangle.Inflate(Card(b), -1, -1); if (src.Width < 40 || src.Height < 40) continue;
              var dst = new Rectangle(r.L - o.X + src.X, r.T - o.Y + src.Y, src.Width, src.Height);
              g.SmoothingMode = SmoothingMode.AntiAlias;
              for (int i = 8; i >= 1; i--) using (var sb = new SolidBrush(Color.FromArgb(7, 0, 0, 0))) using (var sp = Round(Rectangle.Inflate(new Rectangle(dst.X, dst.Y + 4, dst.Width, dst.Height), i, i), 22 + i)) g.FillPath(sb, sp);
              using (var path = Round(dst, 22)) { g.SetClip(path); g.DrawImage(b, dst, src, GraphicsUnit.Pixel); g.ResetClip(); }
            }
          }
          var ci = new CURSORINFO(); ci.cbSize = Marshal.SizeOf(ci);
          if (GetCursorInfo(ref ci) && ci.flags == 1) { var dc = g.GetHdc(); DrawIconEx(dc, ci.pt.X - o.X, ci.pt.Y - o.Y, ci.hCursor, 0, 0, 0, IntPtr.Zero, 3); g.ReleaseHdc(dc); }
          canvas.Save(Path.Combine(outDir, string.Format("f{0:D7}.jpg", t0)), enc, ep);
          n++;
        }
      }
      long wait = interval - (sw.ElapsedMilliseconds - t0); if (wait > 0) Thread.Sleep((int)wait);
    }
    return n + " frames in " + (sw.ElapsedMilliseconds / 1000.0) + " s";
  }
}
"@
# the app's java process is the one with a window (its MainWindowTitle is empty while a dialog is open)
$p = Get-Process java -ErrorAction Stop | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
if (-not $p) { throw 'Penny Wise window not found' }
New-Item -ItemType Directory -Force $OutDir | Out-Null
Remove-Item (Join-Path $OutDir 'STOP') -ErrorAction SilentlyContinue
[Rec]::Run($p.Id, $OutDir, $Fps)

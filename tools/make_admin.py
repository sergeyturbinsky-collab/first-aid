# יוצר את admin/index.html מתוך index.html: אותה אפליקציה, אבל נפתחת ישר לניהול ועם מניפסט וסמלים משלה.
# להריץ אחרי כל שינוי ב-index.html:  python3 tools/make_admin.py
import os, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(root, "index.html"), encoding="utf-8").read()
def rep(a, b):
    global s
    if s.count(a) != 1: sys.exit(f"not found once: {a}")
    s = s.replace(a, b)
rep("<head>\n", '<head>\n<base href="../">\n<script>window.ADMIN_APP = true;</script>\n')
rep('<title>לומדת עזרה ראשונה</title>', '<title>ניהול לומדת עזרה ראשונה</title>')
rep('<link rel="manifest" href="manifest.webmanifest">', '<link rel="manifest" href="admin/manifest.webmanifest">')
rep('<link rel="icon" type="image/png" href="icon-192-v3.png">', '<link rel="icon" type="image/png" href="admin/icon-192.png">')
rep('<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon-v3.png">', '<link rel="apple-touch-icon" sizes="180x180" href="admin/apple-touch-icon.png">')
rep('<meta name="apple-mobile-web-app-title" content="עזרה ראשונה">', '<meta name="apple-mobile-web-app-title" content="ניהול לומדה">')
open(os.path.join(root, "admin", "index.html"), "w", encoding="utf-8").write(s)
print("admin/index.html written")

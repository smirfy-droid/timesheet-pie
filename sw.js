[1mdiff --git a/app.js b/app.js[m
[1mindex 9d58643..9ed43dd 100644[m
[1m--- a/app.js[m
[1m+++ b/app.js[m
[36m@@ -1346,7 +1346,7 @@[m [mfunction renderSettings() {[m
         </article>[m
 [m
         <p class="app-version">[m
[31m-            🥧 Timesheet Pie · Version 1.0.2[m
[32m+[m[32m            🥧 Timesheet Pie · Version 1.1.0[m
         </p>[m
     `;[m
 [m
[1mdiff --git a/sw.js b/sw.js[m
[1mindex 5868a66..fee50fd 100644[m
[1m--- a/sw.js[m
[1m+++ b/sw.js[m
[36m@@ -1,6 +1,6 @@[m
 "use strict";[m
 [m
[31m-const CACHE_NAME = "timesheet-pie-v12-dev";[m
[32m+[m[32mconst CACHE_NAME = "timesheet-pie-v1.1.0";[m
 [m
 const APP_FILES = [[m
     "./",[m

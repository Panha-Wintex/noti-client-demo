importScripts('https://www.gstatic.com/firebasejs/12.1.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.1.0/firebase-messaging-compat.js');

(function(){
    // Decode base64 values at runtime
    const d = s => atob(s);
    const cfg = {
        k: d("QUl6YVN5REVrbkhNTHRSN3lHeWpmajFHRXJ5bjFXR3ZrTDlLNmlJ"),
        a: d("bm90aWZpY2F0aW9uLTkxZDQ3LmZpcmViYXNlYXBwLmNvbQ=="),
        p: d("bm90aWZpY2F0aW9uLTkxZDQ3"),
        s: d("bm90aWZpY2F0aW9uLTkxZDQ3LmFwcHNwb3QuY29t"),
        m: d("OTMxODI2MTIyOTQ2"),
        i: d("MTkzMTgyNjEyMjk0Njp3ZWI6Nzg0MDkyNzgxMGY4NTQ0NzBlYmI1Yg=="),
        g: d("Ry0zMEpKRlJETlNY")
    };

    // Initialize Firebase
    firebase.initializeApp({
        apiKey: cfg.k,
        authDomain: cfg.a,
        projectId: cfg.p,
        storageBucket: cfg.s,
        messagingSenderId: cfg.m,
        appId: cfg.i,
        measurementId: cfg.g
    });

    const M = firebase.messaging();

    // Background message handling
    M.onBackgroundMessage(p=>{
        if(p.data){
            const {title:t, body:b, icon:i} = p.data;
            self.registration.showNotification(t||"No title",{
                body:b||"",
                icon:i||"",
                tag:Date().toString(),
                renotify:false,
                requireInteraction:true
            });
        }
    });

    // Push listener
    self.addEventListener("push",e=>{
        if(e.data){
            const pl = e.data.json();
            if(pl.data){
                const {title:t, body:b, icon:i} = pl.data;
                e.waitUntil(
                    self.registration.showNotification(t||"No title",{
                        body:b||"",
                        icon:i||"",
                        tag:Date().toString(),
                        renotify:false
                    })
                );
            }
        }
    });
})();

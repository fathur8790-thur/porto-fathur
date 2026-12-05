// EmailJS: isi 3 nilai ini setelah membuat service/template di EmailJS.
        const EMAILJS_CONFIG = {
            publicKey: "97_v-5-kCHqIWk1wW",
            serviceId: "service_yu8l9c3",
            templateId: "template_an43wjc"
        };
        if (window.emailjs && EMAILJS_CONFIG.publicKey !== "YOUR_EMAILJS_PUBLIC_KEY") {
            emailjs.init({
                publicKey: EMAILJS_CONFIG.publicKey,
                blockHeadless: true,
                limitRate: {
                    id: 'portfolio_contact_rate',
                    throttle: 60000
                }
            });
        }

        const firebaseConfig = {
            apiKey: "AIzaSyBTh6btrIe6cpP2xDtaurzWPLS3Khp0fOg",
            authDomain: "fathur-portofolio.firebaseapp.com",
            databaseURL: "https://fathur-portofolio-default-rtdb.firebaseio.com",
            projectId: "fathur-portofolio",
            storageBucket: "fathur-portofolio.firebasestorage.app",
            messagingSenderId: "175926860356",
            appId: "1:175926860356:web:f0c4864fab3e5ea106ba11"
        };
        const FIREBASE_ENABLED = firebaseConfig.apiKey && firebaseConfig.apiKey !== "YOUR_API_KEY";

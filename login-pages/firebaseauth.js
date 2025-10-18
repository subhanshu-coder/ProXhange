// // Import the functions you need from the SDKs you need
// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
// import {getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/10.11.1/firebase-auth.js";
// import{getFirestore, setDoc, doc, collection, addDoc, query, where, getDocs, serverTimestamp} from "https://www.gstatic.com/firebasejs/10.11.1/firebase-firestore.js";
// import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-analytics.js";

// const firebaseConfig = {
//    apiKey: "AIzaSyAblQIcqTbYBuqHhWcIpLzTLAQ22EYT1fo",
//    authDomain: "login-form-72408.firebaseapp.com",
//    projectId: "login-form-72408",
//    storageBucket: "login-form-72408.firebasestorage.app",
//    messagingSenderId: "1058095484756",
//    appId: "1:1058095484756:web:21a48a04280c32cc0602c1",
//    measurementId: "G-2BCR82M8V4"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const auth = getAuth();
// const db = getFirestore(app);
// const analytics = getAnalytics(app);

// // User Activity Tracking System
// class UserActivityTracker {
//     constructor(userId) {
//         this.userId = userId;
//         this.sessionStartTime = new Date();
//         this.lastActivityTime = this.sessionStartTime;
//         this.activePages = [];
//         this.activityCollection = collection(db, "userActivities");
//         this.userSessionRef = null;
//     }

//     // Initialize a new user session
//     async startSession() {
//         try {
//             // Create a new session document
//             const sessionData = {
//                 userId: this.userId,
//                 deviceInfo: this.getDeviceInfo(),
//                 startTime: serverTimestamp(),
//                 lastActiveTime: serverTimestamp(),
//                 browser: navigator.userAgent,
//                 referrer: document.referrer || "direct",
//                 status: "active"
//             };

//             // Add the session to Firestore
//             const docRef = await addDoc(collection(db, "userSessions"), sessionData);
//             this.userSessionRef = docRef.id;
            
//             // Log with Firebase Analytics
//             logEvent(analytics, 'session_start', {
//                 user_id: this.userId
//             });
            
//             console.log("Session started successfully", this.userSessionRef);
            
//             // Set up tracking for page visibility changes
//             this.setupVisibilityTracking();
            
//             // Set up page unload tracking
//             window.addEventListener('beforeunload', this.endSession.bind(this));
            
//             return this.userSessionRef;
//         } catch (error) {
//             console.error("Error starting session:", error);
//             return null;
//         }
//     }
    
//     // Log when user visits a page
//     async logPageView(pageName, pageUrl) {
//         if (!this.userId) return;
        
//         try {
//             const activityData = {
//                 userId: this.userId,
//                 sessionId: this.userSessionRef,
//                 type: "page_view",
//                 pageName: pageName,
//                 pageUrl: pageUrl || window.location.href,
//                 timestamp: serverTimestamp()
//             };
            
//             await addDoc(this.activityCollection, activityData);
            
//             // Update active pages
//             if (!this.activePages.includes(pageName)) {
//                 this.activePages.push(pageName);
//             }
            
//             // Log with Firebase Analytics
//             logEvent(analytics, 'page_view', {
//                 page_title: pageName,
//                 page_location: pageUrl || window.location.href,
//                 user_id: this.userId
//             });
            
//             this.updateLastActive();
            
//             // Log to unified activity collection
//             await logUserActivity(this.userId, 'pageview', `Viewed page: ${pageName}`);
//         } catch (error) {
//             console.error("Error logging page view:", error);
//         }
//     }
    
//     // Log user interactions (clicks, form submissions, etc)
//     async logUserInteraction(actionType, actionDetails) {
//         if (!this.userId) return;
        
//         try {
//             const activityData = {
//                 userId: this.userId,
//                 sessionId: this.userSessionRef,
//                 type: "user_interaction",
//                 actionType: actionType,
//                 actionDetails: actionDetails,
//                 timestamp: serverTimestamp()
//             };
            
//             await addDoc(this.activityCollection, activityData);
            
//             // Log with Firebase Analytics
//             logEvent(analytics, actionType, {
//                 ...actionDetails,
//                 user_id: this.userId
//             });
            
//             this.updateLastActive();
            
//             // Log to unified activity collection
//             await logUserActivity(this.userId, 'interaction', `Action: ${actionType} on ${actionDetails.target}`);
//         } catch (error) {
//             console.error("Error logging user interaction:", error);
//         }
//     }
    
//     // Log errors encountered by the user
//     async logError(errorType, errorMessage, errorStack) {
//         if (!this.userId) return;
        
//         try {
//             const activityData = {
//                 userId: this.userId,
//                 sessionId: this.userSessionRef,
//                 type: "error",
//                 errorType: errorType,
//                 errorMessage: errorMessage,
//                 errorStack: errorStack,
//                 timestamp: serverTimestamp()
//             };
            
//             await addDoc(this.activityCollection, activityData);
            
//             // Log with Firebase Analytics
//             logEvent(analytics, 'app_exception', {
//                 description: `${errorType}: ${errorMessage}`,
//                 fatal: errorType === 'critical' ? true : false,
//                 user_id: this.userId
//             });
            
//             // Log to unified activity collection
//             await logUserActivity(this.userId, 'error', `Error: ${errorMessage} (${errorType || 'no type'})`);
//         } catch (error) {
//             console.error("Error logging user error:", error);
//         }
//     }
    
//     // Track when user leaves the page or app
//     async endSession() {
//         if (!this.userId || !this.userSessionRef) return;
        
//         try {
//             const sessionDuration = (new Date() - this.sessionStartTime) / 1000; // in seconds
            
//             // Update the session document
//             await setDoc(doc(db, "userSessions", this.userSessionRef), {
//                 endTime: serverTimestamp(),
//                 status: "ended",
//                 duration: sessionDuration
//             }, { merge: true });
            
//             // Log with Firebase Analytics
//             logEvent(analytics, 'session_end', {
//                 session_duration: sessionDuration,
//                 user_id: this.userId
//             });
            
//             console.log("Session ended successfully");
            
//             // Log to unified activity collection
//             await logUserActivity(this.userId, 'session', 'Session ended');
//         } catch (error) {
//             console.error("Error ending session:", error);
//         }
//     }
    
//     // Update the last activity time
//     async updateLastActive() {
//         this.lastActivityTime = new Date();
        
//         if (this.userSessionRef) {
//             try {
//                 await setDoc(doc(db, "userSessions", this.userSessionRef), {
//                     lastActiveTime: serverTimestamp()
//                 }, { merge: true });
//             } catch (error) {
//                 console.error("Error updating last active time:", error);
//             }
//         }
//     }
    
//     // Setup tracking for when the user switches tabs or minimizes
//     setupVisibilityTracking() {
//         document.addEventListener('visibilitychange', async () => {
//             if (document.visibilityState === 'hidden') {
//                 await this.logUserInteraction('page_inactive', {
//                     page: window.location.pathname
//                 });
//             } else {
//                 await this.logUserInteraction('page_active', {
//                     page: window.location.pathname
//                 });
//             }
//         });
//     }
    
//     // Get basic device info for tracking
//     getDeviceInfo() {
//         const userAgent = navigator.userAgent;
//         const deviceInfo = {
//             isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent),
//             screenWidth: window.screen.width,
//             screenHeight: window.screen.height,
//             language: navigator.language,
//             timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
//         };
        
//         return deviceInfo;
//     }
// }

// // Global tracker instance
// let activityTracker = null;

// // Initialize the activity tracker when user logs in
// function initActivityTracking(userId) {
//     activityTracker = new UserActivityTracker(userId);
//     activityTracker.startSession();
    
//     // Track the current page
//     const currentPage = window.location.pathname.split('/').pop() || 'home';
//     activityTracker.logPageView(currentPage);
    
//     return activityTracker;
// }

// // Function to get user activity data for admin view
// async function getUserActivityData(userId) {
//     try {
//         // Query for user sessions
//         const sessionsQuery = query(
//             collection(db, "userSessions"), 
//             where("userId", "==", userId)
//         );
//         const sessionSnapshot = await getDocs(sessionsQuery);
//         const sessions = [];
        
//         sessionSnapshot.forEach((doc) => {
//             sessions.push({
//                 id: doc.id,
//                 ...doc.data()
//             });
//         });
        
//         // Query for user activities
//         const activitiesQuery = query(
//             collection(db, "userActivities"),
//             where("userId", "==", userId)
//         );
//         const activitiesSnapshot = await getDocs(activitiesQuery);
//         const activities = [];
        
//         activitiesSnapshot.forEach((doc) => {
//             activities.push({
//                 id: doc.id,
//                 ...doc.data()
//             });
//         });
        
//         return {
//             sessions,
//             activities
//         };
//     } catch (error) {
//         console.error("Error getting user activity data:", error);
//         return null;
//     }
// }

// // Log any user activity for real-time tracking
// async function logUserActivity(userId, type, details) {
//     try {
//         if (!userId) {
//             console.warn("No user ID provided for activity logging");
//             return;
//         }
        
//         const activityData = {
//             userId: userId,
//             type: type, // 'pageview', 'interaction', 'error', 'session'
//             details: details,
//             timestamp: new Date(),
//             deviceInfo: activityTracker.getDeviceInfo()
//         };
        
//         // Add to the unified activity collection for real-time tracking
//         const activityRef = collection(db, "allUserActivity");
//         await addDoc(activityRef, activityData);
        
//         console.log(`User activity logged: ${type}`);
//     } catch (error) {
//         console.error("Error logging user activity:", error);
//     }
// }

// function showMessage(message, divId){
//    var messageDiv=document.getElementById(divId);
//    messageDiv.style.display="block";
//    messageDiv.innerHTML=message;
//    messageDiv.style.opacity=1;
//    setTimeout(function(){
//        messageDiv.style.opacity=0;
//    },5000);
// }

// const signUp=document.getElementById('submitSignUp');
// signUp.addEventListener('click', (event)=>{
//    event.preventDefault();
//    const email=document.getElementById('rEmail').value;
//    const password=document.getElementById('rPassword').value;
//    const firstName=document.getElementById('fName').value;
//    const lastName=document.getElementById('lName').value;

//    const auth=getAuth();
//    const db=getFirestore();

//    createUserWithEmailAndPassword(auth, email, password)
//    .then((userCredential)=>{
//        const user=userCredential.user;
//        const userData={
//            email: email,
//            firstName: firstName,
//            lastName:lastName
//        };
//        showMessage('Account Created Successfully', 'signUpMessage');
//        const docRef=doc(db, "users", user.uid);
//        setDoc(docRef,userData)
//        .then(()=>{
//            window.location.href='login-pages/dashboard.html';
//        })
//        .catch((error)=>{
//            console.error("error writing document", error);

//        });
//    })
//    .catch((error)=>{
//        const errorCode=error.code;
//        if(errorCode=='auth/email-already-in-use'){
//            showMessage('Email Address Already Exists !!!', 'signUpMessage');
//        }
//        else{
//            showMessage('unable to create User', 'signUpMessage');
//        }
//    })
// });

// const signIn=document.getElementById('submitSignIn');
// signIn.addEventListener('click', (event)=>{
//    event.preventDefault();
//    const email=document.getElementById('email').value;
//    const password=document.getElementById('password').value;
//    const auth=getAuth();

//    signInWithEmailAndPassword(auth, email,password)
//    .then((userCredential)=>{
//        const user=userCredential.user;
//        localStorage.setItem('loggedInUserId', user.uid);
       
//        // Initialize activity tracking
//        initActivityTracking(user.uid);
       
//        // Log the successful login
//        if (activityTracker) {
//            activityTracker.logUserInteraction('login', {
//                method: 'email_password',
//                success: true
//            });
//        }
       
//        // Add backward fade transition
//        const style = document.createElement('style');
//        style.textContent = `
//            @keyframes backwardFade {
//                0% { 
//                    opacity: 1;
//                    transform: translateX(0);
//                }
//                100% { 
//                    opacity: 0;
//                    transform: translateX(-100px);
//                }
//            }
           
//            /* Preload dashboard background to prevent white flash */
//            #preloader {
//                position: fixed;
//                top: 0;
//                left: 0;
//                width: 100%;
//                height: 100%;
//                background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
//                z-index: 9999;
//                opacity: 0;
//                pointer-events: none;
//            }
//        `;
//        document.head.appendChild(style);
       
//        // Create preloader to prevent white flash
//        const preloader = document.createElement('div');
//        preloader.id = 'preloader';
//        document.body.appendChild(preloader);
       
//        // Apply backward fade
//        document.body.style.animation = 'backwardFade 0.8s ease-in-out forwards';
       
//        // Make preloader visible just before redirect
//        setTimeout(() => {
//            preloader.style.opacity = '1';
//        }, 700);
       
//        // Redirect after animation
//        setTimeout(() => {
//            window.location.href = 'login-pages/dashboard.html';
//        }, 800);
//    })
//    .catch((error)=>{
//        console.error("Error:", error);
//        const errorCode = error.code;
//        const errorMessage = error.message;
       
//        // Log the failed login attempt
//        if (activityTracker) {
//            activityTracker.logError('login_error', errorMessage, errorCode);
//        }
       
//        if(errorCode === 'auth/invalid-credential') {
//            showMessage("Invalid email or password. Please try again.", "signInMessage");
//        } else {
//            showMessage("Error: " + errorMessage, "signInMessage");
//        }
//    });
// })

// firebase.auth().onAuthStateChanged((user) => {
//     if (user) {
//         // User is signed in, redirect to profile.html
//         window.location.href = "profile.html";
//     } else {
//         // User is signed out, stay on the login/signup page
//         console.log("No user is signed in.");
//     }
// });

// // Add event listener for the Sign In button
// document.getElementById("submitSignIn").addEventListener("click", (e) => {
//     e.preventDefault();
//     const email = document.getElementById("email").value;
//     const password = document.getElementById("password").value;

//     firebase.auth().signInWithEmailAndPassword(email, password)
//         .then(() => {
//             console.log("Login successful!");
//         })
//         .catch((error) => {
//             console.error("Error during login:", error.message);
//             document.getElementById("signInMessage").style.display = "block";
//             document.getElementById("signInMessage").innerText = error.message;
//         });
// });

// // Add event listener for the Sign Up button
// document.getElementById("submitSignUp").addEventListener("click", (e) => {
//     e.preventDefault();
//     const email = document.getElementById("rEmail").value;
//     const password = document.getElementById("rPassword").value;

//     firebase.auth().createUserWithEmailAndPassword(email, password)
//         .then(() => {
//             console.log("Registration successful!");
//         })
//         .catch((error) => {
//             console.error("Error during registration:", error.message);
//             document.getElementById("signUpMessage").style.display = "block";
//             document.getElementById("signUpMessage").innerText = error.message;
//         });
// });
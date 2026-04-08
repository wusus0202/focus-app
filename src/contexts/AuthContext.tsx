import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, onAuthStateChanged, FirebaseUser, db, doc, onSnapshot, setDoc, checkRedirectResult } from '../firebase';

interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  role?: string;
  points?: number;
  level?: number;
  streak?: number;
  tasks_completed_today?: number;
  total_tasks_completed?: number;
  completion_rate?: number;
}

interface AuthContextType {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, profile: null, loading: true });

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. 針對 Android：檢查是否有重導向回來的登入結果
    const initAuth = async () => {
      try {
        await checkRedirectResult();
      } catch (e) {
        console.error("初始化 Redirect 檢查失敗", e);
      }
    };
    initAuth();

    // 2. 監聽登入狀態
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      
      if (firebaseUser) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const unsubscribeProfile = onSnapshot(userRef, async (docSnap) => {
          if (docSnap.exists()) {
            setProfile(docSnap.data() as UserProfile);
          } else {
            const basicProfile: UserProfile = {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || 'User',
              email: firebaseUser.email || null,
              photoURL: firebaseUser.photoURL || null,
              role: 'user',
              points: 0,
              level: 1,
              streak: 0,
              tasks_completed_today: 0,
              total_tasks_completed: 0,
              completion_rate: 0
            };
            try {
              await setDoc(userRef, basicProfile);
              setProfile(basicProfile);
            } catch (error) {
              console.error("建立個人資料失敗:", error);
            }
          }
          setLoading(false);
        }, (err) => {
          console.error("Profile 監聽失敗:", err);
          setLoading(false);
        });
        
        return () => unsubscribeProfile();
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyAnwvW19ag1d8r_ucPrmDZ4DkDbpVH1Z6c',
  authDomain: 'tp3-dr4-11bd9.firebaseapp.com',
  projectId: 'tp3-dr4-11bd9',
  storageBucket: 'tp3-dr4-11bd9.firebasestorage.app',
  messagingSenderId: '720317619426',
  appId: '1:720317619426:web:2b8374eec135176da552bb'
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)

export default app
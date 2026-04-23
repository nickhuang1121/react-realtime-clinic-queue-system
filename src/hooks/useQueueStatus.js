import { useEffect, useState } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase/firebase'
import { emptyQueueStatus } from '../constants/queueStatus'


export default function useQueueStatus() {
    const [queueStatus, setQueueStatus] = useState(emptyQueueStatus)

    useEffect(() => {
        const docRef = doc(db, 'queueStatus', 'current')
        const unsubscribe = onSnapshot(docRef, (docSnap) => {
            if (docSnap.exists()) {
                const data = docSnap.data()
                setQueueStatus(data)
            } else {
                setQueueStatus(emptyQueueStatus)
            }
        })

        return unsubscribe
    }, [])

    return queueStatus

}
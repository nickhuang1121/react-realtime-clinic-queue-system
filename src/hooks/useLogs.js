import { useEffect, useState } from 'react'
import {
    collection,
    limit,
    onSnapshot,
    orderBy,
    query
} from 'firebase/firestore'
import { db } from '../firebase/firebase'

export default function useLogs(user) {
    const [logs, setLogs] = useState([])
    useEffect(() => {
        if (!user) return

        const q = query(
            collection(db, 'logs'),
            orderBy('createAt', 'desc'),
            limit(10)
        )

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const logsData = snapshot.docs.map(docItem => ({
                id: docItem.id,
                ...docItem.data()
            }))

            setLogs(logsData)
        })

        return unsubscribe
    }, [user])

    return logs
}
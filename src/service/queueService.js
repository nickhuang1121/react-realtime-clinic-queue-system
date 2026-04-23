import {
    addDoc,
    collection,
    doc,
    serverTimestamp,
    updateDoc
} from 'firebase/firestore'
import { db } from '../firebase/firebase'

export async function saveQueueStatus(queueStatus, overrides = {}) {
    const docRef = doc(db, 'queueStatus', 'current')

    await updateDoc(docRef, {
        currentNumber: queueStatus.currentNumber,
        lastNormalNumber: queueStatus.lastNormalNumber,
        skippedNumber: queueStatus.skippedNumber,
        customCalledNumber: queueStatus.customCalledNumber,
        notice: queueStatus.notice,
        ...overrides,
        updateAt: serverTimestamp(),
    })
}

export async function addLog(actionType, afterNumber, beforeNumber) {
    await addDoc(collection(db, 'logs'), {
        actionType,
        createAt: serverTimestamp(),
        afterNumber, beforeNumber
    })
}


export async function resetQueueStatus(emptyQueueStatus) {
    const docRef = doc(db, 'queueStatus', 'current')

    await updateDoc(docRef, {
        ...emptyQueueStatus,
        updateAt: serverTimestamp(),
    })
}
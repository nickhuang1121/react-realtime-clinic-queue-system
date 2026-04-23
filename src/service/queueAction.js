import { addLog, saveQueueStatus, resetQueueStatus } from "./queueService";
import { emptyQueueStatus } from '../constants/queueStatus'

export async function callNextAction(queueStatus) {
    const nextNumber = queueStatus.lastNormalNumber + 1

    await saveQueueStatus(queueStatus, {
        currentNumber: nextNumber,
        lastNormalNumber: nextNumber,
        customCalledNumber: false,
    })
    await addLog('正常叫號', queueStatus.currentNumber, nextNumber)
}

export async function skipCurrentAction(queueStatus) {
    const skippedList = [...queueStatus.skippedNumber, queueStatus.currentNumber]
    const nextNumber = queueStatus.lastNormalNumber + 1

    await saveQueueStatus(queueStatus, {
        currentNumber: nextNumber,
        lastNormalNumber: nextNumber,
        skippedNumber: skippedList,
        customCalledNumber: false,
    })

    await addLog('儲存過號', queueStatus.currentNumber, queueStatus.currentNumber)

}

export async function callSkippedAction(queueStatus) {

    const nextSkippedNumber = queueStatus.skippedNumber[0]
    const remaingSkippedNumber = queueStatus.skippedNumber.slice(1)

    await saveQueueStatus(queueStatus, {
        currentNumber: nextSkippedNumber,
        lastNormalNumber: queueStatus.lastNormalNumber,
        skippedNumber: remaingSkippedNumber,
        customCalledNumber: true,
    })
    await addLog('過號叫號', queueStatus.currentNumber, nextSkippedNumber)
}

export async function resetQueueAction() {
    await resetQueueStatus(emptyQueueStatus)
}

export async function saveNoticeAction(queueStatus, notice) {
    await saveQueueStatus(queueStatus, {
        notice,
    })
}

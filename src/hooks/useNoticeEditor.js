import { useState } from 'react'
import { saveNoticeAction } from '../service/queueAction'

export default function useNoticeEditor(user, queueStatus) {
    const isLoggedIn = Boolean(user)
    const [noticeInput, setNoticeInput] = useState(null)

    const currentNotice = queueStatus.notice || ''
    const displayedNotice = noticeInput ?? currentNotice
    const hasNoticeChanged = displayedNotice !== currentNotice

    const canSaveNotice =
        isLoggedIn &&
        displayedNotice.length <= 120 &&
        hasNoticeChanged

    let noticeHint = ''

    if (!isLoggedIn) {
        noticeHint = '請先登入Google才能操作'
    } else if (displayedNotice.length > 120) {
        noticeHint = '公告不能超過 120 字'
    } else if (!hasNoticeChanged) {
        noticeHint = '目前沒有尚未儲存的公告變更'
    }


    function handleNoticeInputChange(nextValue) {
        setNoticeInput(nextValue)
    }

    async function handleSaveNotice() {
        if (!user) {
            console.log('請先登入Google')
            return
        }

        if (displayedNotice.length > 120) {
            console.log('公告不能超過 120 字')
            return
        }

        try {
            await saveNoticeAction(queueStatus, displayedNotice);
            setNoticeInput(null);
            console.log('公告已更新')
        } catch (error) {
            console.log('更新公告失敗', error.code)
            console.log(error)
        }


    }


    return {
        noticeInput: displayedNotice,
        canSaveNotice,
        noticeHint,
        handleNoticeInputChange,
        handleSaveNotice
    }
}
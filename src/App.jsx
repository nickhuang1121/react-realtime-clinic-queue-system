import './App.css'
import './reference-theme.css'
import { useState } from "react"
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from "firebase/auth"
import { auth } from './firebase/firebase'
import PatientPanel from "./components/PatientPanel"
import AdminPanel from "./components/AdminPanel"
import useAuthUser from './hooks/useAuthUser'
import useQueueStatus from './hooks/useQueueStatus'
import useLogs from './hooks/useLogs'
import {
  callNextAction,
  skipCurrentAction,
  callSkippedAction,
  resetQueueAction
} from './service/queueAction'
import useNoticeEditor from './hooks/useNoticeEditor'

function App() {
  const user = useAuthUser()
  const [myNumber, setMyNumber] = useState('')
  const logs = useLogs(user)
  const queueStatus = useQueueStatus()
  const provider = new GoogleAuthProvider()
  const isLoggedIn = Boolean(user)


  const {
    noticeInput,
    canSaveNotice,
    noticeHint,
    handleNoticeInputChange,
    handleSaveNotice,
  } = useNoticeEditor(user, queueStatus)



  const myNumberValue = Number(myNumber)
  const activeNumber = queueStatus.currentNumber
  const normalProgressNumber = queueStatus.lastNormalNumber
  const diff = Number(myNumber) - queueStatus.lastNormalNumber

  let statusType = 'idle'
  let message = ''

  const canCallNext = isLoggedIn
  const canSkip =
    isLoggedIn &&
    queueStatus.currentNumber > 0 &&
    !queueStatus.skippedNumber.includes(queueStatus.currentNumber)
  const canCallSkipped =
    isLoggedIn && queueStatus.skippedNumber.length > 0

  let nextHint = ''
  let skipHint = ''
  let callSkippedHint = ''

  if (!isLoggedIn) {
    nextHint = '請先登入Google才能操作'
    skipHint = '請先登入Google才能操作'
    callSkippedHint = '請先登入Google才能操作'
  } else if (queueStatus.currentNumber <= 0) {
    skipHint = '目前還沒有可標記為過號的號碼'
  } else if (queueStatus.skippedNumber.includes(queueStatus.currentNumber)) {
    skipHint = '目前號碼已經在過號名單中'
  }

  if (isLoggedIn && queueStatus.skippedNumber.length === 0) {
    callSkippedHint = '目前沒有過號可以呼叫'
  }

  if (!myNumber) {
    statusType = 'idle'
    message = '請輸入你的號碼'
  } else if (myNumberValue === activeNumber) {
    statusType = 'active'
    message = '輪到你了'
  } else if (myNumberValue > normalProgressNumber) {
    statusType = 'waiting'
    message = `尚未輪到你，前面還有${diff}位`
  } else if (queueStatus.skippedNumber.includes(myNumberValue)) {
    statusType = 'missed-watch'
    message = '你已經過號，請留意現場叫號'
  } else {
    statusType = 'missed'
    message = '已過號'
  }

  async function handleLogin() {
    try {
      await signInWithPopup(auth, provider)
      console.log('登入成功')
    } catch (error) {
      console.log('登入失敗', error.code)
      console.log(error)
    }
  }

  async function handleLogout() {
    try {
      await signOut(auth)
      console.log('登出成功')
    } catch (error) {
      console.log('登出失敗', error.code)
      console.log(error)
    }
  }

  async function handleNext() {
    if (!user) {
      console.log('請先登入Google')
      return
    }

    try {
      await callNextAction(queueStatus)
    } catch (error) {
      console.log('叫號失敗', error.code)
      console.log(error)
    }
  }

  async function handleSkip() {
    if (!user) {
      console.log('請先登入Google')
      return
    }
    if (queueStatus.currentNumber <= 0) {
      console.log('目前沒有可過號的號碼')
      return
    }
    if (queueStatus.skippedNumber.includes(queueStatus.currentNumber)) {
      console.log('這個號碼已經過號名單中')
      return
    }

    try {
      await skipCurrentAction(queueStatus)
    } catch (error) {
      console.log('儲存過號失敗', error.code)
      console.log(error)
    }
  }

  async function handleCallSkipped() {
    if (!user) {
      console.log('請先登入Google')
      return
    }
    if (queueStatus.skippedNumber.length === 0) {
      console.log('目前沒有過號可以呼叫')
      return
    }
    try {
      await callSkippedAction(queueStatus)
    } catch (error) {
      console.log('呼叫過號失敗', error.code)
      console.log(error)
    }
  }

  async function handleReset() {
    if (!user) {
      console.log('請先登入Google')
      return
    }

    try {
      await resetQueueAction()
      console.log('已重設叫號狀態')
    } catch (error) {
      console.log('重設失敗', error.code)
      console.log(error)
    }
  }




  return (
    <main className="app-shell theme-reference-clinic">
      <div className="app-header">
        <h1 className="app-title">
          診所叫號系統
        </h1>
        <p className="app-subtitle">
          React + Firebase
        </p>
      </div>
      <div className="app-layout">
        <PatientPanel
          queueStatus={queueStatus}
          myNumber={myNumber}
          setMyNumber={setMyNumber}
          message={message}
          statusType={statusType}
        />

        <AdminPanel
          queueStatus={queueStatus}
          user={user}
          logs={logs}
          handleLogin={handleLogin}
          handleLogout={handleLogout}
          handleNext={handleNext}
          handleSkip={handleSkip}
          handleCallSkipped={handleCallSkipped}
          handleReset={handleReset}
          canCallNext={canCallNext}
          canSkip={canSkip}
          canCallSkipped={canCallSkipped}
          nextHint={nextHint}
          skipHint={skipHint}
          callSkippedHint={callSkippedHint}
          noticeInput={noticeInput}
          handleNoticeInputChange={handleNoticeInputChange}
          handleSaveNotice={handleSaveNotice}
          canSaveNotice={canSaveNotice}
          noticeHint={noticeHint}
        />

      </div>
    </main>
  )
}

export default App

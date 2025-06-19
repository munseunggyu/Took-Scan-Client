import { Divider } from '@tookscan/components'
import { LoginForm } from '../../../login/_components/LoginForm'
import { FoundUserInfo } from './_components/FoundUserInfo'

export default function FoundIdPage() {
  return (
    <div>
      <FoundUserInfo />
      <Divider className="my-8" size="md" />
      <LoginForm />
    </div>
  )
}

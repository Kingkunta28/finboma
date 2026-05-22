import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

export default function Settings() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card><h3 className="mb-3 font-semibold">Profile Settings</h3><div className="space-y-3"><Input placeholder="Full name" /><Input placeholder="Email" /><Button>Save profile</Button></div></Card>
      <Card><h3 className="mb-3 font-semibold">Security Settings</h3><div className="space-y-3"><Input placeholder="Current password" type="password" /><Input placeholder="New password" type="password" /><Button>Update password</Button></div></Card>
      <Card><h3 className="mb-3 font-semibold">Notification Preferences</h3><div className="space-y-2 text-sm"><label className="block"><input type="checkbox" defaultChecked /> Email alerts</label><label className="block"><input type="checkbox" defaultChecked /> Fraud monitoring</label><label className="block"><input type="checkbox" /> Weekly reports</label></div></Card>
      <Card><h3 className="mb-3 font-semibold">Theme & Account</h3><p className="text-sm text-slate-300">Customize brand colors, API tokens, and account lifecycle controls.</p><Button className="mt-3" variant="ghost">Manage Account</Button></Card>
    </div>
  )
}
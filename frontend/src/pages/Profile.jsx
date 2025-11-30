import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import { supabase } from '../lib/supabase'
import { User, Settings, Save, Camera, Mail, Bell, Moon, Shield, Sun } from 'lucide-react'
import { setDocumentTitle } from '../utils/meta'

export default function Profile() {
    const { user } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const [activeTab, setActiveTab] = useState('profile')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })

    // Profile State
    const [profile, setProfile] = useState({
        full_name: '',
        address: '',
        phone: '',
        avatar_url: ''
    })

    // Settings State
    const [settings, setSettings] = useState({
        emailNotifications: true,
        twoFactor: false,
        publicProfile: true
    })

    useEffect(() => {
        setDocumentTitle('My Profile')
        if (user) {
            fetchProfile()
        }
    }, [user])

    const fetchProfile = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single()

            if (error) throw error
            if (data) {
                setProfile({
                    full_name: data.full_name || '',
                    address: data.address || '',
                    phone: data.phone || '',
                    avatar_url: data.avatar_url || ''
                })
            }
        } catch (error) {
            console.error('Error fetching profile:', error)
        }
    }

    const handleProfileUpdate = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage({ type: '', text: '' })

        try {
            const { error } = await supabase
                .from('profiles')
                .upsert({
                    id: user.id,
                    ...profile,
                    updated_at: new Date()
                })

            if (error) throw error
            setMessage({ type: 'success', text: 'Profile updated successfully!' })
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to update profile: ' + error.message })
        } finally {
            setLoading(false)
        }
    }

    const handleSettingToggle = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }))
        // In a real app, you would save this to a 'settings' table or local storage
        setMessage({ type: 'success', text: 'Settings saved!' })
        setTimeout(() => setMessage({ type: '', text: '' }), 2000)
    }

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-light mb-8">Account Settings</h1>

            <div className="grid md:grid-cols-4 gap-8">
                {/* Sidebar Navigation */}
                <div className="md:col-span-1">
                    <div className="bg-white/80 dark:bg-dark/60 backdrop-blur-md border border-slate-200 dark:border-teal/30 rounded-2xl overflow-hidden shadow-sm dark:shadow-none">
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${activeTab === 'profile'
                                ? 'bg-cyan-50 dark:bg-teal/20 text-cyan-600 dark:text-teal-400 border-l-4 border-cyan-600 dark:border-teal'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-light'
                                }`}
                        >
                            <User className="w-5 h-5" />
                            My Profile
                        </button>
                        <button
                            onClick={() => setActiveTab('settings')}
                            className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${activeTab === 'settings'
                                ? 'bg-cyan-50 dark:bg-teal/20 text-cyan-600 dark:text-teal-400 border-l-4 border-cyan-600 dark:border-teal'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-light'
                                }`}
                        >
                            <Settings className="w-5 h-5" />
                            Preferences
                        </button>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="md:col-span-3">
                    <div className="bg-white/80 dark:bg-dark/60 backdrop-blur-md border border-slate-200 dark:border-teal/30 rounded-2xl p-8 min-h-[500px] shadow-sm dark:shadow-none">

                        {/* Feedback Message */}
                        {message.text && (
                            <div className={`mb-6 p-4 rounded-xl border ${message.type === 'success'
                                ? 'bg-green-500/10 border-green-500/20 text-green-600 dark:text-green-400'
                                : 'bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400'
                                }`}>
                                {message.text}
                            </div>
                        )}

                        {/* PROFILE TAB */}
                        {activeTab === 'profile' && (
                            <div className="animate-fade-in">
                                <h2 className="text-2xl font-bold text-light mb-6">Edit Profile</h2>

                                <div className="flex items-center gap-6 mb-8">
                                    <div className="relative group cursor-pointer">
                                        <div className="w-24 h-24 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-cyan-500 dark:border-teal/50">
                                            {profile.avatar_url ? (
                                                <img src={profile.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-slate-500 dark:text-slate-400">
                                                    <User className="w-10 h-10" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Camera className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-light font-medium">Profile Photo</p>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm">Click to upload new photo</p>
                                    </div>
                                </div>

                                <form onSubmit={handleProfileUpdate} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                                            <input
                                                type="text"
                                                value={profile.full_name}
                                                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                                                className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-slate-900 dark:text-white focus:border-cyan-500 dark:focus:border-teal focus:ring-1 focus:ring-cyan-500 dark:focus:ring-teal outline-none"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone Number</label>
                                            <input
                                                type="tel"
                                                value={profile.phone}
                                                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                                className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-slate-900 dark:text-white focus:border-cyan-500 dark:focus:border-teal focus:ring-1 focus:ring-cyan-500 dark:focus:ring-teal outline-none"
                                                placeholder="+1 (555) 000-0000"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Address</label>
                                            <textarea
                                                value={profile.address}
                                                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                                                rows={3}
                                                className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-slate-900 dark:text-white focus:border-cyan-500 dark:focus:border-teal focus:ring-1 focus:ring-cyan-500 dark:focus:ring-teal outline-none resize-none"
                                                placeholder="123 Main St, City, Country"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Avatar URL</label>
                                            <input
                                                type="url"
                                                value={profile.avatar_url}
                                                onChange={(e) => setProfile({ ...profile, avatar_url: e.target.value })}
                                                className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-slate-900 dark:text-white focus:border-cyan-500 dark:focus:border-teal focus:ring-1 focus:ring-cyan-500 dark:focus:ring-teal outline-none"
                                                placeholder="https://example.com/avatar.jpg"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="bg-cyan-600 dark:bg-teal text-white dark:text-dark font-bold py-3 px-8 rounded-xl hover:bg-cyan-700 dark:hover:bg-teal-400 transition-colors flex items-center gap-2 disabled:opacity-50"
                                        >
                                            {loading ? (
                                                'Saving...'
                                            ) : (
                                                <>
                                                    <Save className="w-5 h-5" /> Save Changes
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* SETTINGS TAB */}
                        {activeTab === 'settings' && (
                            <div className="animate-fade-in">
                                <h2 className="text-2xl font-bold text-light mb-6">App Preferences</h2>

                                <div className="space-y-6">
                                    {/* Email Notifications */}
                                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-blue-500/20 rounded-lg text-blue-500 dark:text-blue-400">
                                                <Mail className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="text-light font-medium">Email Notifications</p>
                                                <p className="text-slate-600 dark:text-slate-400 text-sm">Receive updates about your orders</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleSettingToggle('emailNotifications')}
                                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.emailNotifications ? 'bg-cyan-600 dark:bg-teal' : 'bg-slate-300 dark:bg-slate-600'
                                                }`}
                                        >
                                            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${settings.emailNotifications ? 'left-7' : 'left-1'
                                                }`} />
                                        </button>
                                    </div>

                                    {/* Dark Mode */}
                                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-purple-500/20 rounded-lg text-purple-500 dark:text-purple-400">
                                                {theme === 'dark' ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
                                            </div>
                                            <div>
                                                <p className="text-light font-medium">Dark Mode</p>
                                                <p className="text-slate-600 dark:text-slate-400 text-sm">Toggle dark theme</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={toggleTheme}
                                            className={`w-12 h-6 rounded-full transition-colors relative ${theme === 'dark' ? 'bg-cyan-600 dark:bg-teal' : 'bg-slate-300 dark:bg-slate-600'
                                                }`}
                                        >
                                            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${theme === 'dark' ? 'left-7' : 'left-1'
                                                }`} />
                                        </button>
                                    </div>

                                    {/* Two Factor Auth */}
                                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-green-500/20 rounded-lg text-green-600 dark:text-green-400">
                                                <Shield className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="text-light font-medium">Two-Factor Authentication</p>
                                                <p className="text-slate-600 dark:text-slate-400 text-sm">Add an extra layer of security</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleSettingToggle('twoFactor')}
                                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.twoFactor ? 'bg-cyan-600 dark:bg-teal' : 'bg-slate-300 dark:bg-slate-600'
                                                }`}
                                        >
                                            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${settings.twoFactor ? 'left-7' : 'left-1'
                                                }`} />
                                        </button>
                                    </div>

                                    {/* Public Profile */}
                                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-orange-500/20 rounded-lg text-orange-600 dark:text-orange-400">
                                                <User className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="text-light font-medium">Public Profile</p>
                                                <p className="text-slate-600 dark:text-slate-400 text-sm">Allow others to see your profile</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleSettingToggle('publicProfile')}
                                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.publicProfile ? 'bg-cyan-600 dark:bg-teal' : 'bg-slate-300 dark:bg-slate-600'
                                                }`}
                                        >
                                            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${settings.publicProfile ? 'left-7' : 'left-1'
                                                }`} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    )
}

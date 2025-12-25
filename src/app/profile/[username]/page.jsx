'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import axios from 'axios'
import { useAuth } from "@/context/AuthContext";
import { Mail } from 'lucide-react';

export default function ProfilePage() {
  const { user, token } = useAuth();
  const params = useParams()
  const router = useRouter()
  const profileUsername = params.username

  const [profileData, setProfileData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({ name: '', oldPassword: '', newPassword: '' })
  const [updateMessage, setUpdateMessage] = useState('')

  // آیا کاربر لاگین کرده، اجازه ویرایش این پروفایل را دارد؟
  const canEdit = user && user.username === profileUsername;

  useEffect(() => {
    // اگر توکن وجود ندارد، کاربر را به صفحه لاگین هدایت کن
    if (!token) {
      router.push('/login')
      return
    }

    const fetchProfile = async () => {
      try {
        const response = await axios.get('/api/user/profile', {
          params: { username: profileUsername }, // ارسال username به عنوان query param
          headers: { Authorization: `Bearer ${token}` },
        })
        setProfileData(response.data)
        setFormData({ ...formData, name: response.data.name })
      } catch (err) {
        setError('Failed to load profile.')
        if (err.response?.status === 401) {
         router.push('/login')
        }
      } finally {
        setLoading(false)
      }
    }

     fetchProfile()
  }, [token, profileUsername, router])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setUpdateMessage('')

    try {
      const response = await axios.put('/api/user/profile', 
        { ...formData, username: profileUsername }, // ارسال username در بدنه درخواست
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setProfileData(response.data)
      setIsEditing(false)
      setUpdateMessage('Profile updated successfully!')
      setFormData({ ...formData, oldPassword: '', newPassword: '' })
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update profile.')
    }
  }

  if (loading) return <div className="flex justify-center items-center min-h-screen">Loading...</div>
  if (error && !profileData) return <div className="flex justify-center items-center min-h-screen text-red-500">{error}</div>
  if (!profileData) return null

  return (
    <main className="flex items-center justify-center min-h-screen bg-zinc-900 p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-md">
            {profileData.name.charAt(0).toUpperCase()}
          </div>
          
          {!isEditing ? (
            <h1 className="mt-4 text-2xl font-bold text-gray-800">{profileData.name}</h1>
          ) : (
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="mt-4 text-2xl font-bold text-center border-b-2 border-gray-300 focus:border-blue-500 outline-none"
            />
          )}
          <p className="text-gray-500">@{profileData.username}</p>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex justify-center items-center gap-3 text-gray-600">
            <span>{profileData.email}</span>
            <Mail/>  
          </div>
        </div>

        {/* دکمه ویرایش فقط در صورتی نمایش داده می‌شود که کاربر صاحب پروفایل باشد */}
        {canEdit && !isEditing && (
          <div className="mt-6 flex justify-center">
            <button onClick={() => setIsEditing(true)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              ویرایش پروفایل
            </button>
          </div>
        )}

        {isEditing && (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">رمز عبور قبلی</label>
              <input type="password" name="oldPassword" value={formData.oldPassword} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">رمز عبور جدید</label>
              <input type="password" name="newPassword" value={formData.newPassword} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div className="flex justify-center gap-3">
              <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">ذخیره تغییرات</button>
              <button type="button" onClick={() => { setIsEditing(false); setError(''); setUpdateMessage(''); }} className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500">انصراف</button>
            </div>
          </form>
        )}
        
        {updateMessage && <p className="mt-4 text-center text-green-600">{updateMessage}</p>}
        {error && <p className="mt-4 text-center text-red-600">{error}</p>}
      </div>
    </main>
  )
}
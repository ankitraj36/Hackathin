import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import { User, Mail, Calendar, Ruler, Weight, Dumbbell, Save, Camera, Edit3 } from 'lucide-react';
import { FITNESS_LEVELS, SPORTS } from '../utils/constants';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    age: user?.age || '',
    fitnessLevel: user?.fitnessLevel || 'beginner',
    preferredSport: user?.preferredSport || 'General Fitness',
    height: user?.height || '',
    weight: user?.weight || '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch {
      // Error handled by context
    } finally {
      setIsSaving(false);
    }
  };

  const fields = [
    { label: 'Full Name', name: 'name', type: 'text', icon: User, value: formData.name },
    { label: 'Email', name: 'email', type: 'email', icon: Mail, value: user?.email, disabled: true },
    { label: 'Age', name: 'age', type: 'number', icon: Calendar, value: formData.age },
    { label: 'Height (cm)', name: 'height', type: 'number', icon: Ruler, value: formData.height },
    { label: 'Weight (kg)', name: 'weight', type: 'number', icon: Weight, value: formData.weight },
  ];

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto page-enter">
        <div className="mb-8">
          <h1 className="text-2xl font-bold font-display text-white">Profile</h1>
          <p className="text-dark-400 text-sm mt-1">Manage your account and fitness preferences</p>
        </div>

        {/* Avatar Section */}
        <div className="glass rounded-2xl p-6 mb-6 flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-3xl font-bold font-display text-white">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-dark-800 border border-white/10 flex items-center justify-center text-dark-300 hover:text-white transition-colors">
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white">{user?.name || 'User'}</h2>
            <p className="text-sm text-dark-400">{user?.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary-500/15 text-primary-300 font-medium capitalize">
                {user?.role || 'user'}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-medium capitalize">
                {formData.fitnessLevel}
              </span>
            </div>
          </div>
          <button onClick={() => setIsEditing(!isEditing)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              isEditing ? 'bg-coral-500/15 text-coral-300' : 'glass text-dark-200 hover:text-white hover:bg-white/5'
            }`}>
            <Edit3 className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Fields */}
        <div className="glass rounded-2xl p-6 space-y-5">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-dark-200 mb-2">{field.label}</label>
              <div className="relative">
                <field.icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                <input
                  name={field.name}
                  type={field.type}
                  value={field.value}
                  onChange={handleChange}
                  disabled={!isEditing || field.disabled}
                  className={`w-full pl-11 pr-4 py-3 rounded-xl glass text-white text-sm transition-all
                    ${!isEditing || field.disabled ? 'opacity-60 cursor-not-allowed' : 'focus:ring-2 focus:ring-primary-500/40'}`}
                />
              </div>
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">Fitness Level</label>
            <select name="fitnessLevel" value={formData.fitnessLevel} onChange={handleChange} disabled={!isEditing}
              className={`w-full px-4 py-3 rounded-xl glass text-white text-sm appearance-none transition-all
                ${!isEditing ? 'opacity-60 cursor-not-allowed' : 'focus:ring-2 focus:ring-primary-500/40 cursor-pointer'}`}>
              {FITNESS_LEVELS.map(l => <option key={l.value} value={l.value} className="bg-dark-900">{l.label}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">Preferred Sport</label>
            <select name="preferredSport" value={formData.preferredSport} onChange={handleChange} disabled={!isEditing}
              className={`w-full px-4 py-3 rounded-xl glass text-white text-sm appearance-none transition-all
                ${!isEditing ? 'opacity-60 cursor-not-allowed' : 'focus:ring-2 focus:ring-primary-500/40 cursor-pointer'}`}>
              {SPORTS.map(s => <option key={s} value={s} className="bg-dark-900">{s}</option>)}
            </select>
          </div>

          {isEditing && (
            <button onClick={handleSave} disabled={isSaving}
              className="w-full py-3 rounded-xl gradient-primary text-white font-semibold text-sm
                       hover:shadow-lg hover:shadow-primary-500/30 transition-all flex items-center justify-center gap-2
                       disabled:opacity-60">
              {isSaving ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><Save className="w-4 h-4" />Save Changes</>
              )}
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

import { 
  Smartphone, 
  Home, 
  Shirt, 
  BookOpen, 
  Dumbbell, 
  Sparkles 
} from 'lucide-react'

export const categories = [
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Latest gadgets, phones, laptops and tech accessories',
    icon: Smartphone,
    color: 'cyan',
    gradient: 'from-cyan-500/60 to-blue-500/60',
    borderColor: 'border-cyan-400/30',
    hoverBorder: 'hover:border-cyan-400/50',
    iconColor: 'text-cyan-400',
    bgColor: 'bg-cyan-500/20'
  },
  {
    id: 'home',
    name: 'Home & Living',
    description: 'Furniture, decor, kitchen essentials and home improvement',
    icon: Home,
    color: 'teal',
    gradient: 'from-teal-500/60 to-emerald-500/60',
    borderColor: 'border-teal-400/30',
    hoverBorder: 'hover:border-teal-400/50',
    iconColor: 'text-teal-400',
    bgColor: 'bg-teal-500/20'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    description: 'Trendy clothing, shoes, accessories and lifestyle products',
    icon: Shirt,
    color: 'pink',
    gradient: 'from-pink-500/60 to-rose-500/60',
    borderColor: 'border-pink-400/30',
    hoverBorder: 'hover:border-pink-400/50',
    iconColor: 'text-pink-400',
    bgColor: 'bg-pink-500/20'
  },
  {
    id: 'books',
    name: 'Books',
    description: 'Novels, textbooks, magazines and digital reading materials',
    icon: BookOpen,
    color: 'amber',
    gradient: 'from-amber-500/60 to-yellow-500/60',
    borderColor: 'border-amber-400/30',
    hoverBorder: 'hover:border-amber-400/50',
    iconColor: 'text-amber-400',
    bgColor: 'bg-amber-500/20'
  },
  {
    id: 'sports',
    name: 'Sports & Fitness',
    description: 'Equipment, apparel and gear for all your fitness needs',
    icon: Dumbbell,
    color: 'green',
    gradient: 'from-green-500/60 to-lime-500/60',
    borderColor: 'border-green-400/30',
    hoverBorder: 'hover:border-green-400/50',
    iconColor: 'text-green-400',
    bgColor: 'bg-green-500/20'
  },
  {
    id: 'beauty',
    name: 'Beauty & Care',
    description: 'Cosmetics, skincare, fragrances and personal care items',
    icon: Sparkles,
    color: 'purple',
    gradient: 'from-purple-500/60 to-fuchsia-500/60',
    borderColor: 'border-purple-400/30',
    hoverBorder: 'hover:border-purple-400/50',
    iconColor: 'text-purple-400',
    bgColor: 'bg-purple-500/20'
  }
]

export const getCategoryById = (id) => {
  return categories.find(cat => cat.id === id.toLowerCase())
}

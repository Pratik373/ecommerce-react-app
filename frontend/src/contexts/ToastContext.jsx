import { createContext, useContext, useState, useCallback } from 'react'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'

const ToastContext = createContext()

export const useToast = () => {
    const context = useContext(ToastContext)
    if (!context) {
        throw new Error('useToast must be used within ToastProvider')
    }
    return context
}

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([])

    const addToast = useCallback((message, type = 'info', duration = 4000) => {
        const id = Date.now() + Math.random()
        const toast = { id, message, type, duration }

        setToasts(prev => [...prev, toast])

        if (duration > 0) {
            setTimeout(() => {
                removeToast(id)
            }, duration)
        }

        return id
    }, [])

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id))
    }, [])

    const toast = {
        success: (message, duration) => addToast(message, 'success', duration),
        error: (message, duration) => addToast(message, 'error', duration),
        warning: (message, duration) => addToast(message, 'warning', duration),
        info: (message, duration) => addToast(message, 'info', duration),
    }

    return (
        <ToastContext.Provider value={toast}>
            {children}
            <ToastContainer toasts={toasts} removeToast={removeToast} />
        </ToastContext.Provider>
    )
}

function ToastContainer({ toasts, removeToast }) {
    return (
        <div className="fixed top-4 right-4 z-50 space-y-3 pointer-events-none">
            {toasts.map(toast => (
                <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
            ))}
        </div>
    )
}

function Toast({ toast, onClose }) {
    const { message, type } = toast

    const styles = {
        success: {
            bg: 'bg-green-500/90 dark:bg-green-600/90',
            border: 'border-green-400',
            icon: CheckCircle,
            iconColor: 'text-white'
        },
        error: {
            bg: 'bg-red-500/90 dark:bg-red-600/90',
            border: 'border-red-400',
            icon: AlertCircle,
            iconColor: 'text-white'
        },
        warning: {
            bg: 'bg-yellow-500/90 dark:bg-yellow-600/90',
            border: 'border-yellow-400',
            icon: AlertTriangle,
            iconColor: 'text-white'
        },
        info: {
            bg: 'bg-blue-500/90 dark:bg-blue-600/90',
            border: 'border-blue-400',
            icon: Info,
            iconColor: 'text-white'
        }
    }

    const style = styles[type] || styles.info
    const Icon = style.icon

    return (
        <div
            className={`${style.bg} ${style.border} border backdrop-blur-md rounded-xl shadow-2xl p-4 min-w-[320px] max-w-md pointer-events-auto animate-slide-in-right`}
        >
            <div className="flex items-start gap-3">
                <Icon className={`w-5 h-5 ${style.iconColor} flex-shrink-0 mt-0.5`} />
                <p className="text-white font-medium flex-1 text-sm leading-relaxed">{message}</p>
                <button
                    onClick={onClose}
                    className="text-white/80 hover:text-white transition-colors flex-shrink-0"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
        </div>
    )
}

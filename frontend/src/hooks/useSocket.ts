import { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

export interface NotificationItem {
  id: string;
  type: 'appointment' | 'contact' | 'mentorship';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  data: {
    id: string;
    name: string;
    email: string;
    phone: string;
    createdAt: string;
  };
}

export const useSocket = (token: string | null) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!token) {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      return;
    }

    const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';
    
    // Connect to Socket.io backend
    const socket = io(socketUrl, {
      auth: { token }
    });
    
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Socket connected, joining admin room...');
      socket.emit('join_admin');
    });

    socket.on('new_submission', (payload: any) => {
      console.log('Real-time submission received:', payload);
      const newNotif: NotificationItem = {
        id: Math.random().toString(36).substr(2, 9),
        type: payload.type,
        title: payload.title,
        message: payload.message,
        timestamp: new Date(payload.timestamp || new Date()),
        read: false,
        data: payload.data
      };
      
      setNotifications((prev) => [newNotif, ...prev]);

      // Play subtle notification alert sound if supported
      try {
        const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-200.wav');
        audio.volume = 0.3;
        audio.play().catch(() => {});
      } catch (e) {
        console.warn('Audio feedback error:', e);
      }
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected.');
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [token]);

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return {
    notifications,
    markAsRead,
    markAllAsRead,
    clearNotification,
    clearAll
  };
};
export default useSocket;

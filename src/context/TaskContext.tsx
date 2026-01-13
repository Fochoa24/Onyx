import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Task, TaskPriority, TaskStatus } from '../types/task';
import {
    collection,
    query,
    where,
    onSnapshot,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    orderBy,
    serverTimestamp
} from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from './AuthContext';

interface TaskContextType {
    tasks: Task[];
    addTask: (title: string, description: string, priority: TaskPriority) => void;
    toggleTaskStatus: (id: string) => void;
    deleteTask: (id: string) => void;
    getTasksByStatus: (status: TaskStatus) => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
    const [tasks, setTasks] = useState<Task[]>([]);
    const { user } = useAuth();

    // Subscribe to Tasks
    useEffect(() => {
        console.log("TaskContext: User state changed", user);
        if (!user) {
            console.log("TaskContext: No user, clearing tasks");
            setTasks([]);
            return;
        }

        console.log("TaskContext: Subscribing to tasks for user", user.uid);
        const q = query(
            collection(db, 'tasks'),
            where('userId', '==', user.uid),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            console.log("TaskContext: Snapshot received", snapshot.size, "docs");
            const tasksData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate() || new Date() // Handle Firestore timestamp
            })) as Task[];
            console.log("TaskContext: Processed tasks", tasksData);
            setTasks(tasksData);
        }, (error) => {
            console.error("TaskContext: Snapshot Error", error);
        });

        return () => unsubscribe();
    }, [user]);

    const addTask = async (title: string, description: string = '', priority: TaskPriority = 'medium') => {
        console.log("TaskContext: Attempting to add task", { title, user });
        if (!user) {
            console.error("TaskContext: No user found, cannot add task");
            return;
        }

        try {
            const docRef = await addDoc(collection(db, 'tasks'), {
                title,
                description,
                status: 'todo',
                priority,
                createdAt: serverTimestamp(),
                userId: user.uid
            });
            console.log("TaskContext: Task written with ID: ", docRef.id);
        } catch (error) {
            console.error("TaskContext: Error adding task: ", error);
        }
    };

    const toggleTaskStatus = async (id: string) => {
        const task = tasks.find(t => t.id === id);
        if (!task) return;

        const nextStatus: TaskStatus = task.status === 'todo' ? 'in-progress' : task.status === 'in-progress' ? 'done' : 'todo';

        try {
            const taskRef = doc(db, 'tasks', id);
            await updateDoc(taskRef, {
                status: nextStatus
            });
        } catch (error) {
            console.error("Error updating task: ", error);
        }
    };

    const deleteTask = async (id: string) => {
        try {
            await deleteDoc(doc(db, 'tasks', id));
        } catch (error) {
            console.error("Error deleting task: ", error);
        }
    };

    const getTasksByStatus = (status: TaskStatus) => tasks.filter(t => t.status === status);

    return (
        <TaskContext.Provider value={{ tasks, addTask, toggleTaskStatus, deleteTask, getTasksByStatus }}>
            {children}
        </TaskContext.Provider>
    );
}

export const useTasks = () => {
    const context = useContext(TaskContext);
    if (!context) throw new Error('useTasks must be used within a TaskProvider');
    return context;
};

import { LogicContext } from "../contexts";
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from "../firebase";
import { useState } from "react";

export default function LoginProvider({ children }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [formStatus, setFormStatus] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setFormStatus(null);

        if (!formData.name || !formData.email || !formData.message) {
            setFormStatus({
                type: 'error',
                message: 'Please fill in all fields.',
            });
            setIsSubmitting(false);
            return;
        }

        try {
            const docRef = await addDoc(collection(db, 'contact_messages'), {
                name: formData.name.trim(),
                email: formData.email.trim(),
                message: formData.message.trim(),
                timestamp: serverTimestamp(),
                status: 'unread',
            });

            console.log('Message sent with ID:', docRef.id);

            setFormStatus({
                type: 'success',
                message:
                    "Message sent successfully! I'll get back to you soon.",
            });

            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setFormStatus(null), 5000);
        } catch (error) {
            console.error('Error sending message:', error);
            setFormStatus({
                type: 'error',
                message:
                    'Failed to send message. Please try again or email me directly.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const value = {
        isMenuOpen,
        setIsMenuOpen,
        formData,
        setFormData,
        formStatus,
        setFormStatus,
        isSubmitting,
        setIsSubmitting,
        scrollToSection,
        handleFormChange,
        handleSubmit,
    }

    return <LogicContext value={value}>{children}</LogicContext>;
}

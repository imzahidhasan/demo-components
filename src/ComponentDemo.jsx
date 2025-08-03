import React, { useState } from 'react';
import Button from './components/Button';
import Card from './components/Card';
import Badge from './components/Badge';
import Modal from './components/Modal';
import Input from './components/Input';
import Alert from './components/Alert';
import Spinner from './components/Spinner';
import ProgressBar from './components/ProgressBar';
import Tooltip from './components/Tooltip';

const ComponentDemo = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showAlert, setShowAlert] = useState(true);
    const [inputValue, setInputValue] = useState('');
    const [progress, setProgress] = useState(65);

    const handleProgressChange = () => {
        const newProgress = Math.floor(Math.random() * 100);
        setProgress(newProgress);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-6xl mx-auto px-4 space-y-12">

                {/* Header */}
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Tailwind CSS Component Demo
                    </h1>
                    <p className="text-lg text-gray-600">
                        A collection of reusable React components built with Tailwind CSS
                    </p>
                </div>

                {/* Buttons Section */}
                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Buttons</h2>
                    <div className="flex flex-wrap gap-4">
                        <Button variant="primary">Primary Button</Button>
                        <Button variant="secondary">Secondary Button</Button>
                        <Button variant="outline">Outline Button</Button>
                        <Button variant="primary" disabled>Disabled Button</Button>
                    </div>
                </section>

                {/* Cards Section */}
                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Cards</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Card
                            title="Default Card"
                            content="This is a default card with some content to demonstrate the layout."
                            footer={<Button variant="primary" className="w-full">Action</Button>}
                        />
                        <Card
                            variant="elevated"
                            title="Elevated Card"
                            content="This card has an elevated shadow effect."
                            image="https://via.placeholder.com/400x200/3B82F6/FFFFFF?text=Demo+Image"
                        />
                        <Card
                            variant="dark"
                            title="Dark Card"
                            content="This is a dark themed card variant."
                            footer={<Badge variant="primary">Featured</Badge>}
                        />
                    </div>
                </section>

                {/* Badges Section */}
                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Badges</h2>
                    <div className="flex flex-wrap gap-4">
                        <Badge variant="default">Default</Badge>
                        <Badge variant="primary">Primary</Badge>
                        <Badge variant="success">Success</Badge>
                        <Badge variant="warning">Warning</Badge>
                        <Badge variant="danger">Danger</Badge>
                        <Badge variant="info" size="lg">Large Info</Badge>
                        <Badge variant="dark" size="sm">Small Dark</Badge>
                    </div>
                </section>

                {/* Modal Section */}
                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Modal</h2>
                    <Button onClick={() => setIsModalOpen(true)}>
                        Open Modal
                    </Button>

                    <Modal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        title="Demo Modal"
                        size="md"
                    >
                        <div className="space-y-4">
                            <p className="text-gray-600">
                                This is a demo modal with some content. You can put any content here
                                including forms, images, or other components.
                            </p>
                            <div className="flex justify-end space-x-3">
                                <Button
                                    variant="outline"
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="primary"
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    Confirm
                                </Button>
                            </div>
                        </div>
                    </Modal>
                </section>

                {/* Input Section */}
                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Inputs</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="Enter your email"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            helperText="We'll never share your email"
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="Enter password"
                            required
                        />
                        <Input
                            label="Search"
                            placeholder="Search..."
                            icon={
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            }
                        />
                        <Input
                            label="Disabled Input"
                            value="Cannot edit this"
                            disabled
                        />
                    </div>
                </section>

                {/* Alert Section */}
                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Alerts</h2>
                    <div className="space-y-4 max-w-4xl">
                        {showAlert && (
                            <Alert
                                type="success"
                                title="Success!"
                                dismissible
                                onDismiss={() => setShowAlert(false)}
                            >
                                Your changes have been saved successfully.
                            </Alert>
                        )}

                        <Alert type="error" title="Error">
                            There was an error processing your request.
                        </Alert>

                        <Alert type="warning">
                            This action cannot be undone. Please proceed with caution.
                        </Alert>

                        <Alert type="info">
                            Here's some helpful information about this feature.
                        </Alert>
                    </div>
                </section>

                {/* Spinner Section */}
                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Spinners</h2>
                    <div className="flex items-center space-x-8">
                        <div className="text-center">
                            <Spinner size="sm" color="blue" />
                            <p className="text-sm text-gray-600 mt-2">Small</p>
                        </div>
                        <div className="text-center">
                            <Spinner size="md" color="green" />
                            <p className="text-sm text-gray-600 mt-2">Medium</p>
                        </div>
                        <div className="text-center">
                            <Spinner size="lg" color="red" />
                            <p className="text-sm text-gray-600 mt-2">Large</p>
                        </div>
                        <div className="text-center">
                            <Spinner size="xl" color="purple" />
                            <p className="text-sm text-gray-600 mt-2">Extra Large</p>
                        </div>
                    </div>
                </section>

                {/* Progress Bar Section */}
                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Progress Bars</h2>
                    <div className="space-y-6 max-w-4xl">
                        <ProgressBar
                            value={progress}
                            label="Upload Progress"
                            color="blue"
                        />
                        <ProgressBar
                            value={85}
                            color="green"
                            label="Completion Rate"
                        />
                        <ProgressBar
                            value={45}
                            color="yellow"
                            size="lg"
                            showLabel={false}
                        />
                        <Button onClick={handleProgressChange} variant="outline">
                            Randomize Progress
                        </Button>
                    </div>
                </section>

                {/* Tooltip Section */}
                <section>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Tooltips</h2>
                    <div className="flex flex-wrap gap-4">
                        <Tooltip content="This tooltip appears on top" position="top">
                            <Button variant="outline">Hover me (top)</Button>
                        </Tooltip>
                        <Tooltip content="This tooltip appears on the right" position="right">
                            <Button variant="outline">Hover me (right)</Button>
                        </Tooltip>
                        <Tooltip content="This tooltip appears on the bottom" position="bottom">
                            <Button variant="outline">Hover me (bottom)</Button>
                        </Tooltip>
                        <Tooltip content="This tooltip appears on the left" position="left">
                            <Button variant="outline">Hover me (left)</Button>
                        </Tooltip>
                        <Tooltip
                            content="Click to toggle this tooltip"
                            position="top"
                            trigger="click"
                        >
                            <Button variant="primary">Click me</Button>
                        </Tooltip>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default ComponentDemo;

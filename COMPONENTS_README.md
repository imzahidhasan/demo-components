# Demo Components - Tailwind CSS React Components

This project contains a collection of reusable React components built with Tailwind CSS. Each component is designed to be modular, accessible, and highly customizable.

## 🚀 Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and navigate to the local server URL (usually `http://localhost:5173` or `http://localhost:5174`)

## 📦 Components

### Button

A versatile button component with multiple variants and states.

**Props:**

- `variant`: 'primary' | 'secondary' | 'outline' (default: 'primary')
- `type`: 'button' | 'submit' | 'reset' (default: 'button')
- `disabled`: boolean (default: false)
- `onClick`: function
- `className`: string (additional CSS classes)
- `children`: React node

**Example:**

```jsx
<Button variant="primary" onClick={handleClick}>
  Click me
</Button>
```

### Card

A flexible container component for displaying content.

**Props:**

- `title`: string
- `content`: React node
- `image`: string (image URL)
- `footer`: React node
- `variant`: 'default' | 'elevated' | 'outlined' | 'dark' (default: 'default')
- `className`: string

**Example:**

```jsx
<Card
  title="Card Title"
  content="Card content goes here"
  variant="elevated"
  footer={<Button>Action</Button>}
/>
```

### Badge

Small status indicators or labels.

**Props:**

- `variant`: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'dark'
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `className`: string
- `children`: React node

**Example:**

```jsx
<Badge variant="success" size="sm">
  Active
</Badge>
```

### Modal

A modal dialog component with backdrop and close functionality.

**Props:**

- `isOpen`: boolean (required)
- `onClose`: function (required)
- `title`: string
- `size`: 'sm' | 'md' | 'lg' | 'xl' (default: 'md')
- `showCloseButton`: boolean (default: true)
- `children`: React node

**Example:**

```jsx
<Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  title="Modal Title"
>
  Modal content goes here
</Modal>
```

### Input

A form input component with label, validation, and icon support.

**Props:**

- `type`: string (default: 'text')
- `label`: string
- `placeholder`: string
- `value`: string
- `onChange`: function
- `error`: string
- `disabled`: boolean (default: false)
- `required`: boolean (default: false)
- `helperText`: string
- `icon`: React node
- `className`: string

**Example:**

```jsx
<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
```

### Alert

An alert component for displaying different types of messages.

**Props:**

- `type`: 'success' | 'error' | 'warning' | 'info' (default: 'info')
- `title`: string
- `dismissible`: boolean (default: false)
- `onDismiss`: function
- `className`: string
- `children`: React node

**Example:**

```jsx
<Alert
  type="success"
  title="Success!"
  dismissible
  onDismiss={() => setShowAlert(false)}
>
  Operation completed successfully.
</Alert>
```

### Spinner

A loading spinner component with different sizes and colors.

**Props:**

- `size`: 'sm' | 'md' | 'lg' | 'xl' (default: 'md')
- `color`: 'blue' | 'gray' | 'green' | 'red' | 'yellow' | 'purple' | 'white' (default: 'blue')
- `className`: string

**Example:**

```jsx
<Spinner size="lg" color="green" />
```

### ProgressBar

A progress indicator component with customizable appearance.

**Props:**

- `value`: number (default: 0)
- `max`: number (default: 100)
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `color`: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'gray' (default: 'blue')
- `showLabel`: boolean (default: true)
- `label`: string
- `className`: string

**Example:**

```jsx
<ProgressBar value={75} label="Upload Progress" color="green" />
```

### Tooltip

A tooltip component that shows on hover or click.

**Props:**

- `content`: string | React node (required)
- `position`: 'top' | 'bottom' | 'left' | 'right' (default: 'top')
- `trigger`: 'hover' | 'click' (default: 'hover')
- `className`: string
- `children`: React node (required)

**Example:**

```jsx
<Tooltip content="This is a tooltip" position="top">
  <Button>Hover me</Button>
</Tooltip>
```

## 🎨 Customization

All components are built with Tailwind CSS and can be easily customized by:

1. **Passing custom classes**: Use the `className` prop to add additional styles
2. **Modifying the component files**: Edit the component files directly for more extensive customizations
3. **Extending Tailwind config**: Add custom colors, spacing, etc., in `tailwind.config.js`

## 📂 Project Structure

```
src/
├── components/
│   ├── Alert.jsx
│   ├── Badge.jsx
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Hero.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   ├── ProgressBar.jsx
│   ├── Spinner.jsx
│   ├── Tooltip.jsx
│   └── index.js
├── App.jsx
├── ComponentDemo.jsx
├── index.css
└── main.jsx
```

## 🛠️ Technologies Used

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS post-processor
- **ESLint** - Code linting

## 📱 Features

- **Responsive Design**: All components work on mobile and desktop
- **Accessibility**: Components follow accessibility best practices
- **Dark Mode Support**: Some components include dark mode variants
- **Customizable**: Easy to customize with Tailwind classes
- **Modern React**: Uses functional components and hooks
- **TypeScript Ready**: Can be easily converted to TypeScript

## 🔗 Live Demo

Run `npm run dev` to see all components in action with interactive examples.

## 📄 License

This project is open source and available under the MIT License.

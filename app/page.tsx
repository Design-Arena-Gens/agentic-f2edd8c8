'use client';

import { useState } from 'react';

interface Message {
  role: 'user' | 'agent';
  content: string;
}

interface Platform {
  name: string;
  connected: boolean;
}

interface Project {
  id: string;
  title: string;
  description: string;
  synced: boolean;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'agent',
      content: "Hi! I'm Portfolio Agent. I help you sync your professional profiles automatically. Would you like to connect your accounts or add a project?"
    }
  ]);
  const [input, setInput] = useState('');
  const [platforms, setPlatforms] = useState<Platform[]>([
    { name: 'LinkedIn', connected: false },
    { name: 'GitHub', connected: false },
    { name: 'Portfolio Website', connected: false }
  ]);
  const [projects, setProjects] = useState<Project[]>([]);

  const getAgentResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();

    // How it works
    if (msg.includes('how') && (msg.includes('work') || msg.includes('platform'))) {
      return "Portfolio Agent syncs your projects across all connected platforms instantly.\n\n1. Connect your LinkedIn, GitHub, and portfolio accounts\n2. Add a project with title, description, and details\n3. We automatically update all platforms simultaneously\n4. Any edits sync across all platforms in real-time\n\nNo more manual updates across multiple sites!";
    }

    // Connect accounts
    if (msg.includes('connect') || msg.includes('link') || msg.includes('account')) {
      return "To connect your accounts:\n\n1. Click the 'Connect' button next to each platform\n2. Authorize Portfolio Agent to access your profile\n3. Grant posting permissions\n4. Confirm the connection\n\nOnce connected, all your projects will sync automatically. Start with LinkedIn or GitHub!";
    }

    // Add project
    if (msg.includes('add project') || msg.includes('new project') || msg.includes('create project')) {
      return "To add a project:\n\n1. Click 'Add New Project' in the Projects section\n2. Enter project title and description\n3. Add tech stack, GitHub link, or demo URL (optional)\n4. Click 'Sync to All Platforms'\n\nYour project will instantly appear on all connected accounts!";
    }

    // Update/edit project
    if (msg.includes('update') || msg.includes('edit') || msg.includes('change') || msg.includes('modify')) {
      return "To update a project:\n\n1. Find the project in your Projects list\n2. Click 'Edit' on the project card\n3. Make your changes\n4. Click 'Sync Updates'\n\nAll platforms update automatically. Changes appear within seconds across LinkedIn, GitHub, and your portfolio.";
    }

    // Delete/remove
    if (msg.includes('delete') || msg.includes('remove')) {
      return "To remove a project:\n\n1. Locate the project in your list\n2. Click 'Delete' on the project card\n3. Confirm the deletion\n\nThe project will be removed from all connected platforms simultaneously.";
    }

    // Manage
    if (msg.includes('manage')) {
      return "You can manage your profile from the dashboard:\n\n• Connect/disconnect platforms\n• View all synced projects\n• Edit or delete projects\n• Check sync status\n• View sync history\n\nAll changes are instant. What would you like to manage?";
    }

    // Problems/issues
    if (msg.includes('not working') || msg.includes('problem') || msg.includes('issue') || msg.includes('error')) {
      return "Common solutions:\n\n• Reconnect the affected platform\n• Check platform permissions\n• Verify your internet connection\n• Wait 30 seconds and retry sync\n\nStill having issues? Check your connected accounts and ensure permissions are granted.";
    }

    // Greetings
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return "Hello! I'm here to help with your portfolio syncing. Ask me about connecting accounts, adding projects, or managing your profiles.";
    }

    // Thank you
    if (msg.includes('thank')) {
      return "You're welcome! Let me know if you need anything else.";
    }

    // Default response
    return "I can help you with:\n\n• How the platform works\n• Connecting accounts (LinkedIn, GitHub, portfolio)\n• Adding and managing projects\n• Updating or deleting projects\n• Troubleshooting sync issues\n\nWhat would you like to know?";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    const agentMessage: Message = {
      role: 'agent',
      content: getAgentResponse(input)
    };

    setMessages([...messages, userMessage, agentMessage]);
    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const togglePlatformConnection = (index: number) => {
    const newPlatforms = [...platforms];
    newPlatforms[index].connected = !newPlatforms[index].connected;
    setPlatforms(newPlatforms);

    const platformName = newPlatforms[index].name;
    const action = newPlatforms[index].connected ? 'connected' : 'disconnected';

    setMessages([...messages, {
      role: 'agent',
      content: `${platformName} ${action} successfully! ${newPlatforms[index].connected ? 'Your projects will now sync to this platform.' : ''}`
    }]);
  };

  const addSampleProject = () => {
    const sampleProjects = [
      {
        id: Date.now().toString(),
        title: 'E-Commerce Platform',
        description: 'Full-stack online store with React, Node.js, and MongoDB',
        synced: true
      },
      {
        id: (Date.now() + 1).toString(),
        title: 'Task Management App',
        description: 'Real-time collaboration tool using Next.js and Firebase',
        synced: true
      },
      {
        id: (Date.now() + 2).toString(),
        title: 'AI Chat Bot',
        description: 'Intelligent chatbot with natural language processing',
        synced: true
      }
    ];

    const newProject = sampleProjects[projects.length % sampleProjects.length];
    setProjects([...projects, newProject]);

    setMessages([...messages, {
      role: 'agent',
      content: `Project "${newProject.title}" added and synced to all connected platforms!`
    }]);
  };

  const deleteProject = (id: string) => {
    const project = projects.find(p => p.id === id);
    setProjects(projects.filter(p => p.id !== id));

    setMessages([...messages, {
      role: 'agent',
      content: `Project "${project?.title}" removed from all platforms.`
    }]);
  };

  const quickAction = (action: string) => {
    setInput(action);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Portfolio Agent</h1>
        <p>Sync your professional profiles automatically</p>
      </header>

      <div className="main-content">
        <div className="card">
          <h2>Connected Accounts</h2>
          <ul className="platform-list">
            {platforms.map((platform, index) => (
              <li key={platform.name} className="platform-item">
                <span className="platform-name">{platform.name}</span>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span className={`status ${platform.connected ? 'connected' : 'disconnected'}`}>
                    {platform.connected ? 'Connected' : 'Not Connected'}
                  </span>
                  <button
                    className={`btn btn-small ${platform.connected ? 'btn-secondary' : 'btn-primary'}`}
                    onClick={() => togglePlatformConnection(index)}
                  >
                    {platform.connected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="info-section">
            <h3>Why Connect?</h3>
            <ul>
              <li>One-click project updates across all platforms</li>
              <li>Automatic syncing saves hours of manual work</li>
              <li>Keep all profiles consistent and up-to-date</li>
            </ul>
          </div>
        </div>

        <div className="card">
          <h2>Your Projects</h2>
          {projects.length === 0 ? (
            <p style={{ color: '#666', marginBottom: '1rem' }}>
              No projects yet. Add your first project to get started!
            </p>
          ) : (
            <div className="project-list">
              {projects.map((project) => (
                <div key={project.id} className="project-item">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span className="status connected">Synced to all platforms</span>
                  <div className="project-actions">
                    <button className="btn btn-small btn-secondary">Edit</button>
                    <button
                      className="btn btn-small btn-secondary"
                      onClick={() => deleteProject(project.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          <button
            className="btn btn-primary"
            style={{ marginTop: '1rem', width: '100%' }}
            onClick={addSampleProject}
          >
            Add New Project
          </button>
        </div>

        <div className="card chat-section">
          <h2>Chat with Portfolio Agent</h2>
          <div className="chat-box">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.role}`}>
                <div className="message-label">
                  {message.role === 'user' ? 'You' : 'Portfolio Agent'}
                </div>
                <div style={{ whiteSpace: 'pre-line' }}>{message.content}</div>
              </div>
            ))}
          </div>

          <div className="quick-actions">
            <button
              className="btn btn-small btn-secondary"
              onClick={() => quickAction('How does the platform work?')}
            >
              How it works
            </button>
            <button
              className="btn btn-small btn-secondary"
              onClick={() => quickAction('How do I connect my accounts?')}
            >
              Connect accounts
            </button>
            <button
              className="btn btn-small btn-secondary"
              onClick={() => quickAction('How do I add a project?')}
            >
              Add project
            </button>
            <button
              className="btn btn-small btn-secondary"
              onClick={() => quickAction('How do I update a project?')}
            >
              Update project
            </button>
          </div>

          <div className="chat-input-area" style={{ marginTop: '1rem' }}>
            <input
              type="text"
              className="chat-input"
              placeholder="Ask me anything about syncing your profiles..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="btn btn-primary" onClick={handleSend}>
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

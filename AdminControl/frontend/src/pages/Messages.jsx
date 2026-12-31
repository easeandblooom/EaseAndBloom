import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { formsAPI } from '../services/api';

const FORM_NAMES = { partner: 'Partner with us', 'big-sister': 'Big Sister application', volunteer: 'Volunteer' };
const LABELS = {
  name: 'Name',
  organisation: 'Organisation',
  email: 'Email',
  idea: 'What they have in mind',
  phone: 'Phone or WhatsApp',
  place: 'Country and city',
  over25: '25 or older',
  work: 'Work or study',
  why: 'Why they want to be a Big Sister',
  mentored: 'Has mentored or worked with young people',
  mentoredMore: 'More about that',
  helpWith: 'Can help with',
  time: 'Time they can give',
  languages: 'Languages',
  about: 'What they do',
  link: 'Link to their work',
  contact1Name: 'Person 1',
  contact1Knows: 'Person 1: how they know each other',
  contact1Reach: 'Person 1: email or phone',
  contact2Name: 'Person 2',
  contact2Knows: 'Person 2: how they know each other',
  contact2Reach: 'Person 2: email or phone',
  agreeChecks: 'Agreed to be checked',
  agreeRules: 'Agreed to the rules for keeping girls safe',
  agreeKeep: 'Agreed that we keep their details',
};

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [state, setState] = useState('loading');

  const load = useCallback(async () => {
    try {
      const { data } = await formsAPI.getAll();
      setMessages(data.data.submissions);
      setState('ready');
    } catch {
      setState('failed');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const changeStatus = async (message) => {
    try {
      await formsAPI.updateStatus(message._id, message.status === 'new' ? 'done' : 'new');
      load();
    } catch {
      toast.error('That did not save. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
        <p className="text-gray-600">Sent from the forms on the website. Only super admins can see this page.</p>
      </div>
      {state === 'loading' && <p className="text-gray-600">Loading...</p>}
      {state === 'failed' && <p className="text-red-700">Messages could not be loaded. Please refresh the page.</p>}
      {state === 'ready' && messages.length === 0 && <p className="text-gray-600">No messages yet.</p>}
      {messages.map((message) => (
        <article key={message._id} className="bg-white rounded-lg shadow p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-gray-900">
              {FORM_NAMES[message.form] || message.form}
              {message.status === 'new' && <span className="ml-2 text-sm text-pink-700">New</span>}
            </h2>
            <span className="text-sm text-gray-500">{new Date(message.createdAt).toLocaleString()}</span>
          </div>
          <dl className="space-y-2">
            {Object.entries(message.answers).map(([key, value]) => (
              <div key={key}>
                <dt className="text-sm font-medium text-gray-500">{LABELS[key] || key}</dt>
                <dd className="text-gray-900 whitespace-pre-wrap break-words">{(Array.isArray(value) ? value.join(', ') : value) || 'Not answered'}</dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={() => changeStatus(message)} className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
            {message.status === 'new' ? 'Mark as done' : 'Mark as new'}
          </button>
        </article>
      ))}
    </div>
  );
};

export default Messages;

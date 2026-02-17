import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ticketsAPI } from '../../services/api';
import Input from '../common/Input';
import TextArea from '../common/TextArea';
import Select from '../common/Select';
import Button from '../common/Button';

const CreateTicketForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    category: '',
    priority: 'Medium',
    customerName: '',
    customerEmail: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const categories = [
    'Technical Support',
    'Billing',
    'Feature Request',
    'Bug Report',
    'General Inquiry',
    'Other',
  ];

  const priorities = ['Low', 'Medium', 'High'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.customerName.trim()) newErrors.customerName = 'Name is required';
    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Invalid email address';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await ticketsAPI.create(formData);
      toast.success(`Ticket created successfully! Your ticket number is: ${response.data.ticketNumber}`);
      navigate(`/track/${response.data.ticketNumber}`);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to create ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Create New Ticket</h2>
      <form onSubmit={handleSubmit}>
        <Input
          label="Subject *"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          error={errors.subject}
          placeholder="Brief summary of your issue"
        />

        <TextArea
          label="Description *"
          name="description"
          value={formData.description}
          onChange={handleChange}
          error={errors.description}
          placeholder="Please describe your issue in detail"
        />

        <Select
          label="Category *"
          name="category"
          value={formData.category}
          onChange={handleChange}
          error={errors.category}
        >
          <option value="">Select a category</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </Select>

        <Select
          label="Priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          {priorities.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </Select>

        <Input
          label="Your Name *"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
          error={errors.customerName}
          placeholder="John Doe"
        />

        <Input
          label="Your Email *"
          name="customerEmail"
          type="email"
          value={formData.customerEmail}
          onChange={handleChange}
          error={errors.customerEmail}
          placeholder="john@example.com"
        />

        <Button type="submit" isLoading={loading}>
          Submit Ticket
        </Button>
      </form>
    </div>
  );
};

export default CreateTicketForm;

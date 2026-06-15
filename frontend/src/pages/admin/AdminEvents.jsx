import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Calendar, Plus, MapPin, Clock, Users, Edit2, Trash2, X, Save } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { PageHeader, Modal, Input, Button, Pagination } from '../../components/common';
import './AdminEvents.css';

export default function AdminEvents() {
  const [events, setEvents] = useState([
    { id: 1, title: 'Annual Alumni Meet 2024', date: '2024-12-15', time: '10:00 AM', location: 'Main Auditorium', type: 'Meetup', attendees: 120 },
    { id: 2, title: 'Career Guidance Workshop', date: '2024-11-20', time: '02:00 PM', location: 'Seminar Hall B', type: 'Workshop', attendees: 45 },
    { id: 3, title: 'Tech Talk: AI in 2025', date: '2024-11-05', time: '11:00 AM', location: 'Virtual (Zoom)', type: 'Webinar', attendees: 85 },
    { id: 4, title: 'Startup Networking', date: '2024-10-25', time: '06:00 PM', location: 'Innovation Hub', type: 'Meetup', attendees: 60 },
    { id: 5, title: 'Resume Review Session', date: '2024-10-15', time: '03:00 PM', location: 'Library Conference Room', type: 'Workshop', attendees: 30 },
    { id: 6, title: 'Guest Lecture: Cloud Computing', date: '2024-10-05', time: '11:00 AM', location: 'Auditorium A', type: 'Webinar', attendees: 150 },
    { id: 7, title: 'Mock Interviews', date: '2024-09-28', time: '09:00 AM', location: 'Placement Cell', type: 'Workshop', attendees: 25 },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [formData, setFormData] = useState({ title: '', date: '', time: '', location: '', type: 'Meetup' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Pagination Logic
  const totalPages = Math.ceil(events.length / itemsPerPage);
  const currentEvents = events.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleEdit = (event) => {
    setCurrentEvent(event);
    setFormData(event);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(e => e.id !== id));
    }
  };

  const handleSave = () => {
    if (currentEvent) {
      setEvents(events.map(e => e.id === currentEvent.id ? { ...formData, id: currentEvent.id, attendees: currentEvent.attendees } : e));
    } else {
      setEvents([...events, { ...formData, id: Date.now(), attendees: 0 }]);
    }
    setIsModalOpen(false);
    setCurrentEvent(null);
    setFormData({ title: '', date: '', time: '', location: '', type: 'Meetup' });
  };

  return (
    <DashboardLayout role="admin">
      <PageHeader 
        title="Events Management" 
        subtitle="Create and manage upcoming alumni events and workshops."
        actions={
          <Button icon={Plus} onClick={() => setIsModalOpen(true)}>
            Create Event
          </Button>
        }
      />

      <div className="events-grid">
        {currentEvents.map(event => (
          <div key={event.id} className="event-card">
            <div className="event-card-header">
              <div className="event-header-top">
                <div className="event-icon-box">
                  <Calendar size={24} />
                </div>
                <span className="event-type-badge">{event.type}</span>
              </div>
              <h3 className="event-title">{event.title}</h3>
              <div className="event-meta">
                <div className="event-meta-item">
                  <Clock size={16} />
                  <span>{event.date} at {event.time}</span>
                </div>
                <div className="event-meta-item">
                  <MapPin size={16} />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>
            <div className="event-card-footer">
              <div className="event-attendees">
                <Users size={16} />
                <span>{event.attendees} Attending</span>
              </div>
              <div className="action-btn-group">
                <Button variant="outline" size="sm" icon={Edit2} onClick={() => handleEdit(event)} />
                <Button variant="danger" size="sm" icon={Trash2} onClick={() => handleDelete(event.id)} />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentEvent ? 'Edit Event' : 'Create New Event'}
        footer={
          <div className="modal-footer">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} icon={Save}>
              Save Event
            </Button>
          </div>
        }
      >
        <div className="modal-form">
          <Input 
            label="Event Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. Annual Alumni Meet"
          />
          <div className="form-row">
            <Input 
              label="Date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
            <Input 
              label="Time"
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            />
          </div>
          <Input 
            label="Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="e.g. Main Auditorium or Zoom Link"
          />
          <div className="form-group">
            <label className="form-label">Event Type</label>
            <select 
              className="form-input"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="Meetup">Meetup</option>
              <option value="Workshop">Workshop</option>
              <option value="Webinar">Webinar</option>
              <option value="Conference">Conference</option>
            </select>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}

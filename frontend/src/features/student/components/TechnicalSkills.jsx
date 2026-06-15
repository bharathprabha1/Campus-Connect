import React from 'react';
import { Brain } from 'lucide-react';
import { Card } from '../../../components/common';
import './TechnicalSkills.css';

export default function TechnicalSkills({ skills }) {
  return (
    <Card 
      title="Technical Skills"
      headerAction={<Brain size={20} className="text-primary" />}
      className="section-card"
    >
      <div className="skills-container">
        {skills.map(skill => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
      </div>
    </Card>
  );
}

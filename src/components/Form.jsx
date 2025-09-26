
import React, { useState } from 'react';
import './Form.scss';

const Form = () => {
  const [formData, setFormData] = useState({
    type: 'Bank',
    bankName: '',
    accountHolderName: '',
    accountNumber: '',
    accountType: 'Saving',
    currency: 'INR (₹)',
    openingBalance: '',
    status: '',
    contactNumber: '',
    bankLogo: null,
    // New Interview fields
    job: '',
    candidate: '',
    interviewer: '',
    round: '',
    interviewType: 'In Person',
    startOn: '',
    startTime: '',
    commentForInterviewer: '',
    notifyCandidate: true,
    commentForCandidate: '',
    sendReminder: false
  });

  const handleChange = (e) => {
    const { name, value, type, files, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'file' ? files[0] : type === 'checkbox' ? checked : value,
    });
  };

  const handleTypeChange = (e) => {
    setFormData({ ...formData, type: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
  };

  return (
    <div className="bank-account-form">
      <h2>Add Bank Account</h2>
      <form onSubmit={handleSubmit}>

      <div className='type'>
      <lable>Type</lable>
      </div>
        <div className="form-group radio-group">
          <label> 
            <input
              type="radio"
              value="Bank"
              checked={formData.type === 'Bank'}
              onChange={handleTypeChange}
            />{' '}
            Bank
          </label>
          <label>
            <input
              type="radio"
              value="Cash"
              checked={formData.type === 'Cash'}
              onChange={handleTypeChange}
            />{' '}
            Cash
          </label>

        </div>

        <div className="form-row">
          <label>Bank Name *
            <input type="text" name="bankName" placeholder="e.g. Federal Bank" value={formData.bankName} onChange={handleChange} required />
          </label>
          <label>Account Holder Name *
            <input type="text" name="accountHolderName" placeholder="e.g. John Doe" value={formData.accountHolderName} onChange={handleChange} required />
          </label>
          <label>Account Number *
            <input type="text" name="accountNumber" placeholder="e.g. 123456789" value={formData.accountNumber} onChange={handleChange} required />
          </label>
        </div>

        <div className="form-row">
        <label>Contact Number *
            <input type="text" name="contactNumber" placeholder="e.g. 1234567890" value={formData.contactNumber} onChange={handleChange} required />
          </label>
          <label>Account Type
            <select name="accountType" value={formData.accountType} onChange={handleChange}>
              <option>Saving</option>
              <option>Current</option>
            </select>
          </label>
          <label>Currency *
            <select name="currency" value={formData.currency} onChange={handleChange}>
              <option>INR (₹)</option>
              <option>USD ($)</option>
              <option>EUR (€)</option>
            </select>
          </label>
        </div>

        <div className="form-row3">
        <label>Opening Balance *
            <input type="number" name="openingBalance" placeholder="e.g. 10000" value={formData.openingBalance} onChange={handleChange} required />
          </label>
          <label>Status *
            <select name="status" value={formData.status} onChange={handleChange} required>
              <option value="">--</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </label>
          </div>


        <div className="form-group">
          <label>Bank Logo
            <input className='logo' type="file" name="bankLogo" onChange={handleChange} />
          </label>
        </div>
        <div className="form-actions1">
          <button type="submit">Save</button>
          <button 
           type="reset"
                       onClick={() =>
                         setFormData({
                          job: '',
                          candidate: '',
                          interviewer: '',
                          round: '',
                          interviewType: 'In Person',
                          startOn: '',
                          startTime: '',
                          commentForInterviewer: '',
                          notifyCandidate: true,
                          commentForCandidate: '',
                          sendReminder: false
                         })
                       }
          >Cancel</button>
        </div>
        

        {/* New Interview Schedule Fields */}
        
        <div className='interview-form'>
        <h2>Interview Details</h2>
        <div className="form-row">
          <label>Job *
            <select name="job" value={formData.job} onChange={handleChange} required>
              <option value="">--</option>
              <option value="Developer">Developer</option>
            </select>
          </label>
          <label>Candidate *
            <select name="candidate" value={formData.candidate} onChange={handleChange} required>
              <option value="">--</option>
              <option value="John Doe">John Doe</option>
            </select>
          </label>
          <label>Interviewer *
            <select name="interviewer" value={formData.interviewer} onChange={handleChange} required>
              <option value="">Nothing selected</option>
              <option value="Jane Smith">Jane Smith</option>
            </select>
          </label>
          <label>Round *
            <select name="round" value={formData.round} onChange={handleChange} required>
              <option value="">--</option>
              <option value="1">1</option>
              <option value="2">2</option>
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>Interview Type
            <select name="interviewType" value={formData.interviewType} onChange={handleChange}>
              <option value="In Person">In Person</option>
              <option value="Online">Online</option>
            </select>
          </label>
          <label>Start On *
            <input type="date" name="startOn" value={formData.startOn} onChange={handleChange} required />
          </label>
          <label>Start Time *
            <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} required />
          </label>
        </div>

        <label>Comment for Interviewer
          <textarea name="commentForInterviewer" value={formData.commentForInterviewer} onChange={handleChange} />
        </label>
   
        <label className='checkbox-label'>
          <input type="checkbox" name="notifyCandidate" checked={formData.notifyCandidate} onChange={handleChange} /> Notify Candidate
        </label>
   
        <label>Comment for Candidate
          <textarea name="commentForCandidate" value={formData.commentForCandidate} onChange={handleChange} />
        </label>

        <label className='checkbox-2'>
          <input type="checkbox" name="sendReminder" checked={formData.sendReminder} onChange={handleChange} /> Send Reminder
        </label>
        <hr/>

        <div className="form-actions">
          <button type="submit">Save</button>
          <button type="submit">Save & Add More</button>
          <button 
           type="reset"
           onClick={() =>
             setFormData({
               type: 'Bank',
               bankName: '',
               accountHolderName: '',
               accountNumber: '',
               accountType: 'Saving',
               currency: 'INR (₹)',
               contactNumber: '',
               openingBalance: '',
               status: '',
               bankLogo: null,
             })
           }
          >Cancel</button>
        </div>
        </div>
      </form>
    </div>
  );
};

export default Form;













import React, { useState } from 'react';
import './Form.scss';


const Form = () => {
  const [bankData, setBankData] = useState({
    type: 'Bank',
    bankName: '',
    accountHolder: '',
    accountNumber: '',
    accountType: 'Saving',
    currency: 'INR (₹)',
    openingBalance: '',
    contactNumber: '',
    status: '',
    bankLogo: null,
  });

  const [interviewData, setInterviewData] = useState({
    job: '',
    candidate: '',
    interviewer: '',
    round: '',
    interviewType: 'In Person',
    startDate: '',
    startTime: '',
    commentForInterviewer: '',
    commentForCandidate: '',
    notifyCandidate: true,
    sendReminder: false,
  });

  const handleBankChange = (e) => {
    const { name, value, type, files } = e.target;
    setBankData({ ...bankData, [name]: type === 'file' ? files[0] : value });
  };

  const handleInterviewChange = (e) => {
    const { name, value, type, checked } = e.target;
    setInterviewData({ ...interviewData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSave = () => {
    console.log('Bank Account Data:', bankData);
    console.log('Interview Schedule Data:', interviewData);
  };

  return (
    <div className="form-container">
      <h2>Add Bank Account</h2>
      <form className="form-section">
        <div className="form-group">
          <label>Type</label>
          <label><input type="radio" name="type" value="Bank" checked={bankData.type === 'Bank'} onChange={handleBankChange} /> Bank</label>
          <label><input type="radio" name="type" value="Cash" checked={bankData.type === 'Cash'} onChange={handleBankChange} /> Cash</label>
        </div>
        <div className="form-group">
          <label>Bank Name</label>
          <input type="text" name="bankName" value={bankData.bankName} onChange={handleBankChange} />
        </div>
        <div className="form-group">
          <label>Account Holder Name</label>
          <input type="text" name="accountHolder" value={bankData.accountHolder} onChange={handleBankChange} />
        </div>
        <div className="form-group">
          <label>Account Number</label>
          <input type="text" name="accountNumber" value={bankData.accountNumber} onChange={handleBankChange} />
        </div>
        <div className="form-group">
          <label>Account Type</label>
          <select name="accountType" value={bankData.accountType} onChange={handleBankChange}>
            <option value="Saving">Saving</option>
            <option value="Current">Current</option>
          </select>
        </div>
        <div className="form-group">
          <label>Currency</label>
          <select name="currency" value={bankData.currency} onChange={handleBankChange}>
            <option value="INR (₹)">INR (₹)</option>
            <option value="USD ($)">USD ($)</option>
          </select>
        </div>
        <div className="form-group">
          <label>Opening Balance</label>
          <input type="number" name="openingBalance" value={bankData.openingBalance} onChange={handleBankChange} />
        </div>
        <div className="form-group">
          <label>Contact Number</label>
          <input type="text" name="contactNumber" value={bankData.contactNumber} onChange={handleBankChange} />
        </div>
        <div className="form-group">
          <label>Status</label>
          <select name="status" value={bankData.status} onChange={handleBankChange}>
            <option value="">--</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <div className="form-group">
          <label>Bank Logo</label>
          <input type="file" name="bankLogo" onChange={handleBankChange} />
        </div>
      </form>

      <h2>Add Interview Schedule</h2>
      <form className="form-section">
        <div className="form-group">
          <label>Job</label>
          <select name="job" value={interviewData.job} onChange={handleInterviewChange}>
            <option value="">--</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
          </select>
        </div>
        <div className="form-group">
          <label>Candidate</label>
          <select name="candidate" value={interviewData.candidate} onChange={handleInterviewChange}>
            <option value="">--</option>
            <option value="John Doe">John Doe</option>
          </select>
        </div>
        <div className="form-group">
          <label>Interviewer</label>
          <select name="interviewer" value={interviewData.interviewer} onChange={handleInterviewChange}>
            <option value="">Nothing selected</option>
            <option value="Jane Smith">Jane Smith</option>
          </select>
        </div>
        <div className="form-group">
          <label>Round</label>
          <select name="round" value={interviewData.round} onChange={handleInterviewChange}>
            <option value="">--</option>
            <option value="1st Round">1st Round</option>
          </select>
        </div>
        <div className="form-group">
          <label>Interview Type</label>
          <select name="interviewType" value={interviewData.interviewType} onChange={handleInterviewChange}>
            <option value="In Person">In Person</option>
            <option value="Online">Online</option>
          </select>
        </div>
        <div className="form-group">
          <label>Start On</label>
          <input type="date" name="startDate" value={interviewData.startDate} onChange={handleInterviewChange} />
        </div>
        <div className="form-group">
          <label>Start Time</label>
          <input type="time" name="startTime" value={interviewData.startTime} onChange={handleInterviewChange} />
        </div>
        <div className="form-group">
          <label>Comment for Interviewer</label>
          <textarea name="commentForInterviewer" value={interviewData.commentForInterviewer} onChange={handleInterviewChange} />
        </div>
        <div className="form-group checkbox">
          <label><input type="checkbox" name="notifyCandidate" checked={interviewData.notifyCandidate} onChange={handleInterviewChange} /> Notify Candidate</label>
        </div>
        <div className="form-group">
          <label>Comment for Candidate</label>
          <textarea name="commentForCandidate" value={interviewData.commentForCandidate} onChange={handleInterviewChange} />
        </div>
        <div className="form-group checkbox">
          <label><input type="checkbox" name="sendReminder" checked={interviewData.sendReminder} onChange={handleInterviewChange} /> Send Reminder</label>
        </div>
      </form>

      <button className="save-btn" onClick={handleSave}>Save</button>
    </div>
  );
};

export default Form;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './AddContent.css';

export default function AddContent() {
    const { id } = useParams(); // course._id from URL
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        type: '',
        file: null,
    });

    const [message, setMessage] = useState('');
    const [contents, setContents] = useState([]); // existing course content

    useEffect(() => {
        fetchContent();
    }, [id]);

    const fetchContent = async () => {
        try {
            const res = await axios.get('http://localhost:8000/content/get');
            const courseContents = res.data.filter(c => c.course_id === id);
            setContents(courseContents);
        } catch (err) {
            console.error('Failed to fetch contents', err);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setFormData(prev => ({ ...prev, file: e.target.files[0] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = new FormData();
        form.append('title', formData.title);
        form.append('description', formData.description);
        form.append('type', formData.type);
        form.append('file', formData.file);
        form.append('course_id', id);
        form.append('course_name', formData.title); // optional

        try {
            await axios.post('http://localhost:8000/content/add', form, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setMessage('Content uploaded successfully!');
            setFormData({ title: '', description: '', type: '', file: null });
            fetchContent();
        } catch (err) {
            setMessage('Upload failed: ' + (err.response?.data?.error || err.message));
        }
    };

    const handleDelete = async (contentId) => {
        if (window.confirm('Are you sure you want to delete this content?')) {
            try {
                await axios.delete(`http://localhost:8000/content/delete/${contentId}`);
                setMessage('Content deleted successfully!');
                fetchContent();
            } catch (err) {
                console.error('Delete failed', err);
                setMessage('Delete failed: ' + (err.response?.data?.error || err.message));
            }
        }
    };

    const handleUpdate = (item) => {
        navigate(`/updatecontent/${item._id}`, { state: { contentData: item } });
    };

    return (
        <div style={styles.wrapper}>
        <div className="add_content_container">
            <h2>Add Course Content</h2>
            {message && <p className="status-message">{message}</p>}

            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <div>
                    <label>Title:</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Description:</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Type:</label>
                    <select name="type" value={formData.type} onChange={handleChange} required>
                        <option value="">Select Type</option>
                        <option value="video">Video</option>
                        <option value="pdf">PDF</option>
                        <option value="image">Image</option>
                        <option value="text">Text</option>
                    </select>
                </div>
                <div>
                    <label>Upload File:</label>
                    <input
                        type="file"
                        name="file"
                        accept="video/*,application/pdf,image/*,.txt"
                        onChange={handleFileChange}
                        required
                    />
                </div>
                <button type="submit">Upload Content </button>
                <button type="button" onClick={() => navigate(-1)} className="cancel-button">
                    Cancel
                </button>
            </form>
 
            <hr />

          

            </div>
        </div>
    );
}


  
const styles = {
    wrapper: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh', // full height of the viewport
    },
    add_content_container: {
      backgroundColor: '#f0f0f0',
      padding: '10px',
      borderRadius: '8px',
      width: '300px',
      height: '300px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
    }
    
  };
  
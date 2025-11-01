
// Shared JavaScript across all pages
console.log('VoiceForge Studio - Advanced RVC Inference App');

// Update API endpoints for Hugging Face deployment
const API_BASE = window.location.origin;
// Model management functions
async function downloadModelFile(modelUrl, filename) {
    try {
        const response = await fetch(modelUrl);
        if (!response.ok) throw new Error('Download failed');
        
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        return true;
    } catch (error) {
        console.error('Download error:', error);
        return false;
    }
}

function showDownloadProgress(filename, progress) {
    // Create or update progress notification
    let progressElement = document.getElementById('download-progress');
        if (!progressElement) {
            progressElement = document.createElement('div');
            progressElement.id = 'download-progress';
            progressElement.className = 'fixed bottom-4 right-4 bg-gray-800 rounded-lg p-4 shadow-lg z-50';
        progressElement.innerHTML = `
            <div class="flex items-center justify-between mb-2">
                <span class="text-sm text-gray-300">Downloading ${filename}</span>
            </div>
            <div class="w-full bg-gray-700 rounded-full h-2">
                <div class="bg-green-400 h-2 rounded-full transition-all" style="width: ${progress}%"></div>
            </div>
        `;
        document.body.appendChild(progressElement);
    } else {
        const progressBar = progressElement.querySelector('.bg-green-400');
        progressBar.style.width = `${progress}%`;
        }
    }

function updateLocalModelList() {
    // This would update the UI to show downloaded models
    const event = new CustomEvent('modelsUpdated');
    document.dispatchEvent(event);
}

// Expose functions globally for model manager component
window.ModelManagerAPI = {
    downloadModelFile,
    showDownloadProgress,
    updateLocalModelList
};
// Audio processing state
let isRecording = false;
let isProcessing = false;
let mediaRecorder = null;
let audioChunks = [];

// DOM Elements
const recordBtn = document.getElementById('recordBtn');
const processBtn = document.getElementById('processBtn');
const volumeMeter = document.getElementById('volumeMeter');
const outputSection = document.getElementById('outputSection');
const audioInput = document.getElementById('audioInput');

// Initialize audio context for volume visualization
let audioContext;
let analyser;
let microphone;
let javascriptNode;

// File upload handling
audioInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleAudioFile(file);
    }
});

// Drag and drop functionality
document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.querySelector('.border-dashed');
    
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });

    function highlight() {
        dropZone.classList.add('border-purple-400');
    }

    function unhighlight() {
        dropZone.classList.remove('border-purple-400');
    }

    dropZone.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        
        if (files.length > 0 && files[0].type.startsWith('audio/')) {
            handleAudioFile(files[0]);
        }
    }
});

function handleAudioFile(file) {
    console.log('Processing audio file:', file.name);
    // Here you would typically upload the file to your backend
    // For demo purposes, we'll simulate processing
    showProcessingState();
}

// Recording functionality
recordBtn.addEventListener('click', toggleRecording);

async function toggleRecording() {
    if (!isRecording) {
        await startRecording();
    } else {
        stopRecording();
    }
}

async function startRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        // Setup audio context for volume visualization
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        microphone = audioContext.createMediaStreamSource(stream);
        javascriptNode = audioContext.createScriptProcessor(2048, 1, 1);

        analyser.smoothingTimeConstant = 0.8;
        analyser.fftSize = 1024;

        microphone.connect(analyser);
        analyser.connect(javascriptNode);
        javascriptNode.connect(audioContext.destination);

        javascriptNode.onaudioprocess = () => {
            const array = new Uint8Array(analyser.frequencyBinCount);
            analyser.getByteFrequencyData(array);
            const values = array.reduce((a, b) => a + b) / array.length;
            updateVolumeMeter(values);
        };

        // Setup media recorder
        mediaRecorder = new MediaRecorder(stream);
        audioChunks = [];

        mediaRecorder.ondataavailable = (event) => {
            audioChunks.push(event.data);
        };

        mediaRecorder.onstop = () => {
            const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
            // Here you would send the blob to your backend
            console.log('Recording stopped, audio blob created');
        };

        mediaRecorder.start();
        isRecording = true;
        recordBtn.classList.add('recording');
        recordBtn.style.backgroundColor = '#dc2626';
    } catch (error) {
        console.error('Error starting recording:', error);
        alert('Could not access microphone. Please check permissions.');
    }
}

function stopRecording() {
    if (mediaRecorder && isRecording) {
        mediaRecorder.stop();
        isRecording = false;
        recordBtn.classList.remove('recording');
        recordBtn.style.backgroundColor = '#ef4444';
        
        // Clean up audio context
        if (audioContext) {
            audioContext.close();
        }
    }
}

function updateVolumeMeter(volume) {
    const percentage = Math.min(100, (volume / 256) * 100);
    volumeMeter.style.width = `${percentage}%`;
    
    // Change color based on volume level
    if (percentage > 80) {
        volumeMeter.style.backgroundColor = '#ef4444';
    } else if (percentage > 50) {
        volumeMeter.style.backgroundColor = '#f59e0b';
    } else {
        volumeMeter.style.backgroundColor = '#10b981';
    }
}

// Processing functionality
processBtn.addEventListener('click', startProcessing);

function startProcessing() {
    if (isProcessing) return;
    
    isProcessing = true;
    showProcessingState();
    
    // Simulate API call to backend
    setTimeout(() => {
        isProcessing = false;
        showOutput();
    }, 3000);
}

function showProcessingState() {
    processBtn.disabled = true;
    processBtn.innerHTML = `
        <div class="spinner inline-block mr-2"></div>
        Processing...
    `;
}

function showOutput() {
    processBtn.disabled = false;
    processBtn.innerHTML = `
        <i data-feather="play" class="w-5 h-5 inline mr-2"></i>
        Start Conversion
    `;
    
    outputSection.classList.remove('hidden');
    outputSection.classList.add('animate-fade-in');
    
    // Update feather icons
    feather.replace();
}

// Real-time audio visualization
function initializeAudioVisualization() {
    // This would be implemented for real-time audio waveform display
    console.log('Audio visualization initialized');
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeAudioVisualization();
});
import numpy as np
import librosa
import soundfile as sf
from scipy import signal

class AudioProcessor:
    """Audio processing utilities for voice conversion"""
    
    @staticmethod
    def normalize_audio(audio):
        """Normalize audio to [-1, 1] range"""
        max_val = np.max(np.abs(audio))
        if max_val > 0:
            return audio / max_val
        return audio
    
    @staticmethod
    def resample_audio(audio, orig_sr, target_sr):
        """Resample audio to target sample rate"""
        if orig_sr == target_sr:
            return audio
        
        return librosa.resample(
            y=audio,
            orig_sr=orig_sr,
            target_sr=target_sr
        )
    
    @staticmethod
    def trim_silence(audio, sr, top_db=20):
        """Trim silence from audio"""
        return librosa.effects.trim(audio, top_db=top_db)[0]
    
    @staticmethod
    def compute_mel_spectrogram(audio, sr, n_mels=80):
        """Compute mel spectrogram from audio"""
        return librosa.feature.melspectrogram(
            y=audio,
            sr=sr,
            n_mels=n_mels
        )
    
    @staticmethod
    def apply_compression(audio, threshold=0.5, ratio=2):
        """Apply dynamic range compression"""
        compressed = np.copy(audio)
        mask = np.abs(audio) > threshold
        compressed[mask] = threshold + (compressed[mask] - threshold) / ratio
        return compressed
    
    @staticmethod
    def extract_features(audio, sr):
        """Extract audio features for voice conversion"""
        features = {}
        features['mfcc'] = librosa.feature.mfcc(y=audio, sr=sr, n_mfcc=13)
        return features

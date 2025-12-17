import whisper
from pathlib import Path
import yt_dlp as ytdl
import ffmpeg
from moviepy import VideoFileClip
import ollama
from ollama import Client
#для ИИ от гугл
client = Client(host='http://localhost:11434')
#скачивание
def download_video(url: str, out_dir: str = "downloads") -> Path:
    outdirpath = Path(out_dir)
    outdirpath.mkdir(parents=True, exist_ok=True)
    ydl_options = {
        'outtmpl': str(outdirpath / '%(title)s.%(ext)s'),
        'format': 'bestvideo+bestaudio/best',
        'noplaylist': True,
        'quiet': True,
        'no_warnings': True,
    }
    with ytdl.YoutubeDL(ydl_options) as ydl:
        info = ydl.extract_info(url, download=True)
        filename = ydl.prepare_filename(info)
    return Path(filename)
#получение аудио
def extract_audio_to_wav(video_path: Path, out_wav: str = 'None', sr: int = 16000) -> Path:
    video_path = Path(video_path)
    if(out_wav) is None:
        out_wav = video_path.with_suffix('.wav')
    out_wav = Path(out_wav)

    clip = VideoFileClip(str(video_path))
    tmp_audio = video_path.with_suffix('.audio.wav')
    clip.audio.write_audiofile(str(tmp_audio), fps = sr)
    clip.close()

    return Path(tmp_audio)
#транскрипция
def transcribe_whisper(audio_path: Path, model_size: str = 'small', language = 'ru', task: str = 'transcribe') -> str:
    audio_path = Path(audio_path)
    model = whisper.load_model(model_size)
        
    result = model.transcribe(
            str(audio_path),
            language=language,
            task=task,
            fp16=False
        )
        
    return result["text"]
#суммаризация
def summarize_text_russian(text):
    prompt = f"""Суммаризируй следующий текст на русском языке до 3000 символов. 
    Текст: {text}
    Содержание:"""
    
    try:
        response = client.generate(
            model='gemma3:1b',
            prompt=prompt,
            options={
                'temperature': 0.6,
                'num_predict': 3000,
            }
        )
        
        return response['response']
    
    except Exception as e:
        print(f"Error during summarization: {e}")
        return None
#функция объединяющая все вышеимеющееся
def summarize_pipeline(url: str):
    try:
        video_path = download_video(url)       
        audio_path = extract_audio_to_wav(video_path)       
        transcript = transcribe_whisper(audio_path)      
        summary = summarize_text_russian(transcript)
        
        return {
            "summary": summary or "No summary generated"
        }
    finally:
        print("smth went wrong HORRIBLY")
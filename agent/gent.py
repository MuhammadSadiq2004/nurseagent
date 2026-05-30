import os
import sys
import time
import threading
import queue
import speech_recognition as sr

class Transcriber:
    def __init__(self, audio_source=0, phrase_time_limit=5):
        self.audio_source = audio_source
        self.phrase_time_limit = phrase_time_limit
        self.recognizer = sr.Recognizer()
        self.microphone = sr.Microphone(self.audio_source)
        self.transcription_queue = queue.Queue()
        self.stop_event = threading.Event()
        self.thread = threading.Thread(target=self._transcribe_loop)

    def start(self):
        self.stop_event.clear()
        if not self.thread.is_alive():
            self.thread = threading.Thread(target=self._transcribe_loop)
            self.thread.start()

    def stop(self):
        self.stop_event.set()
        self.thread.join()

    def _transcribe_loop(self):
        with self.microphone as source:
            self.recognizer.adjust_for_ambient_noise(source)
            while not self.stop_event.is_set():
                try:
                    print("Listening...")
                    audio = self.recognizer.listen(source, phrase_time_limit=self.phrase_time_limit)
                    print("Recognizing...")
                    text = self.recognizer.recognize_google(audio)
                    print(f"Transcribed: {text}")
                    self.transcription_queue.put(text)
                except sr.WaitTimeoutError:
                    print("Listening timed out while waiting for phrase to start")
                except sr.UnknownValueError:
                    print("Could not understand audio")
                except sr.RequestError as e:
                    print(f"Could not request results; {e}")
                except Exception as e:
                    print(f"Error: {e}")

    def get_transcription(self, timeout=None):
        try:
            return self.transcription_queue.get(timeout=timeout)
        except queue.Empty:
            return None

def main():
    transcriber = Transcriber()
    transcriber.start()
    print("Transcriber started. Press Ctrl+C to stop.")
    try:
        while True:
            text = transcriber.get_transcription(timeout=1)
            if text:
                print(f"You said: {text}")
    except KeyboardInterrupt:
        print("\nStopping transcriber...")
        transcriber.stop()
        print("Stopped.")

if __name__ == "__main__":
    main()

// ❌ DO NOT import or require face-api.js here
// faceapi is already available globally

const video = document.getElementById('video');

Promise.all([
  faceapi.nets.ssdMobilenetv1.loadFromUri('../,/public,/models'),
  faceapi.nets.faceLandmark68Net.loadFromUri('../,/public,/models'),
  faceapi.nets.faceRecognitionNet.loadFromUri('../,/public,/models')
]).then(startVideo);

function startVideo() {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      video.srcObject = stream;
    })
    .catch(err => console.error('Camera error:', err));
}

<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, update, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
   apiKey: "AIzaSyC9lsjlBXpxomhuqnBW31PCnYBwJ0Rd-Po",
      authDomain: "formresponcesysteam.firebaseapp.com",
      databaseURL: "https://formresponcesysteam-default-rtdb.asia-southeast1.firebasedatabase.app",
      projectId: "formresponcesysteam"
    };

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
window.dbTools = { db, ref, update, onValue };
</script>

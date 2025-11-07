import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import bodyParser from 'body-parser';
import auth from './auth';
import events from './events';
import path from 'path';
import fs from 'fs';

const app = express();
app.use(helmet());
app.use(cors());
app.use(bodyParser.json());

app.use('/api/auth', auth);
app.use('/api/events', events);

// simple health
app.get('/api/health', (req, res) => res.json({ ok: true }));

// serve built frontend if exists
const clientBuild = path.join(process.cwd(), '..', 'frontend', 'dist');
if (fs.existsSync(clientBuild)) {
  app.use(express.static(clientBuild));
  app.get('*', (req, res) => res.sendFile(path.join(clientBuild, 'index.html')));
}

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log('Backend listening on', PORT);
});

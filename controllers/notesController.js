export function getAllNotes(req, res) {
  res.status(200).send('20 Notes!');
}

export function createNotes(req, res) {
  res.status(201).json('Created a new note!');
}

export function updateNotes(req, res) {
  res.status(200).json('Updated a note!');
}

export function deleteNotes(req, res) {
  res.status(200).json('Deleted a note!');
}
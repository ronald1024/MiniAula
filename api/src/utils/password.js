import bcrypt from 'bcryptjs';

const rondas = 10;
const hashFalso = bcrypt.hashSync('passwordQueNuncaCoincide1', rondas);

export function cifrarPassword(password) {
  return bcrypt.hash(password, rondas);
}

export function compararPassword(password, hash) {
  return bcrypt.compare(password, hash ?? hashFalso);
}

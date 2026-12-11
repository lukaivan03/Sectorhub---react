import CopyButton from './CopyButton.jsx';
import { LINKS } from '../config.js';

const BANKS = [
  ['საქართველოს ბანკი · BOG', 'GE09BG0000000574539505'],
  ['თიბისი ბანკი · TBC BANK', 'GE35TB7910145061100144'],
];

export default function BankDetails() {
  return (
    <>
      <div className="bg">
        {BANKS.map(([name, iban]) => (
          <div className="bk" key={iban}>
            <small>{name}</small>
            <b>{iban}</b>
            <CopyButton text={iban} />
          </div>
        ))}
      </div>
      <div className="bg">
        <div className="hl"><small>მიმღები</small><b>ლუკა ივანიაშვილი</b></div>
        <div className="hl"><small>დანიშნულება</small><b>გუნდის სახელი</b></div>
      </div>
      <div style={{ marginTop: 16 }}>
        <a className="btn o" target="_blank" rel="noopener noreferrer" href={LINKS.rules}>SectorHub - დებულება</a>
      </div>
    </>
  );
}

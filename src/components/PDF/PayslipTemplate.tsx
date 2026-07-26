import React, { forwardRef } from 'react';
import { useSalary } from '../../context/SalaryContext';
import { MONTH_NAMES_UPPER } from '../../constants/defaults';
import { isFestivo, formatCurrency } from '../../utils/calculator';

export const PayslipTemplate = forwardRef<HTMLDivElement>((_, ref) => {
  const { currentDate, shifts, rates } = useSalary();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  let oreOrd = 0;
  let oreNotte = 0;
  let oreFest = 0;
  let compBase = 0;
  let compNotte = 0;
  let compFest = 0;
  let compLiq = 0;
  let tfrMat = 0;
  let hasFerragosto = false;

  const lastDay = new Date(year, month + 1, 0).getDate();

  for (let day = 1; day <= lastDay; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const s = shifts[dateStr];

    if (s) {
      const isF = isFestivo(year, month, day);
      oreOrd += s.hours;
      compBase += rates.base * s.hours;
      compLiq += rates.liquidazione * s.hours;
      tfrMat += rates.tfr * s.hours;

      if (s.type === 'N') {
        oreNotte += s.hours;
        compNotte += rates.nightSuppl * s.hours;
      }
      if (isF) {
        oreFest += s.hours;
        compFest += (rates.festivoRate - rates.base) * s.hours;
      }
      if (month === 7 && day === 15) {
        hasFerragosto = true;
      }
    }
  }

  let lordoReale = compBase + compNotte + compFest;
  if (hasFerragosto) lordoReale += rates.ferragostoBonus;

  const inps = lordoReale * rates.inpsRate;
  const netto = lordoReale - inps;
  const totaleComp = lordoReale;

  const cleanCurr = (val: number) => formatCurrency(val).replace('€', '').trim();

  return (
    <div id="payslip-container" style={{ display: 'none' }}>
      <div
        ref={ref}
        id="payslip-template"
        style={{
          width: '800px',
          padding: '40px',
          background: 'white',
          color: 'black',
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif"
        }}
      >
        <div style={{ border: '2px solid black', padding: '10px', marginBottom: '20px', textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '24px', textTransform: 'uppercase' }}>Cedolino Paga Mensile</h1>
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', fontWeight: 'bold' }}>
            {MONTH_NAMES_UPPER[month]} {year}
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', border: '1px solid black', padding: '10px' }}>
          <div style={{ width: '48%' }}>
            <strong style={{ fontSize: '12px' }}>Ditta:</strong><br />
            AZIENDA TURISTICA S.R.L.<br />
            Via del Lavoro, 1<br />
            P.IVA 01234567890
          </div>
          <div style={{ width: '48%', borderLeft: '1px solid black', paddingLeft: '10px' }}>
            <strong style={{ fontSize: '12px' }}>Lavoratore:</strong><br />
            DIPENDENTE STAGIONALE<br />
            Mansione: Lavoro su Turni<br />
            CCNL: Turismo / Pubblici Esercizi
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px', fontSize: '12px' }} border={1}>
          <thead>
            <tr style={{ backgroundColor: '#f0f0f0' }}>
              <th style={{ padding: '8px', textAlign: 'left' }}>Descrizione Elemento</th>
              <th style={{ padding: '8px', textAlign: 'center' }}>Ore/Quantità</th>
              <th style={{ padding: '8px', textAlign: 'right' }}>Base (€)</th>
              <th style={{ padding: '8px', textAlign: 'right' }}>Competenze (€)</th>
              <th style={{ padding: '8px', textAlign: 'right' }}>Trattenute (€)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '8px' }}>Paga Base (Ordinarie)</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>{oreOrd}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{cleanCurr(rates.base)}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{cleanCurr(compBase)}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}></td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Maggiorazione Lavoro Notturno</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>{oreNotte}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{cleanCurr(rates.nightSuppl)}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{cleanCurr(compNotte)}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}></td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Lavoro Festivo/Domenicale</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>{oreFest}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{cleanCurr(rates.festivoRate)}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{cleanCurr(compFest)}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}></td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Rateo 13ª / 14ª / Ferie (Liquid. Mensile)</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>{oreOrd}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{cleanCurr(rates.liquidazione)}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{cleanCurr(compLiq)}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}></td>
            </tr>
            {hasFerragosto && (
              <tr>
                <td style={{ padding: '8px' }}>Bonus Straordinario Ferragosto</td>
                <td style={{ padding: '8px', textAlign: 'center' }}>1</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>65,71</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>65,71</td>
                <td style={{ padding: '8px', textAlign: 'right' }}></td>
              </tr>
            )}
            <tr>
              <td style={{ padding: '8px' }}>Trattenute INPS (9,19% su Lordo)</td>
              <td style={{ padding: '8px', textAlign: 'center' }}></td>
              <td style={{ padding: '8px', textAlign: 'right' }}>9,19%</td>
              <td style={{ padding: '8px', textAlign: 'right' }}></td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{cleanCurr(inps)}</td>
            </tr>
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <div style={{ width: '300px', border: '2px solid black', padding: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>Totale Competenze:</span> <span>{formatCurrency(totaleComp)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', color: 'red' }}>
              <span>Totale Trattenute:</span> <span>{formatCurrency(inps)}</span>
            </div>
            <hr />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px', fontWeight: 'bold', fontSize: '16px' }}>
              <span>NETTO IN BUSTA:</span> <span>{formatCurrency(netto)}</span>
            </div>
          </div>
        </div>

        <p style={{ fontSize: '10px', color: '#555', textAlign: 'center', marginTop: '30px' }}>
          Documento generato ad uso simulativo da Calcolatore Stipendio Stagionale. Non ha validità legale. <br />
          Il TFR maturato (Stimato in <span>{formatCurrency(tfrMat)}</span>) non è incluso in questo netto e verrà liquidato a fine rapporto.
        </p>
      </div>
    </div>
  );
});

PayslipTemplate.displayName = 'PayslipTemplate';

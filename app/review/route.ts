import { NextResponse } from 'next/server';

/**
 * Korte, deelbare reviewlink: maasenwaalzonwering.nl/review
 * stuurt door naar het Google-reviewformulier van adviba.
 */
export function GET() {
  return NextResponse.redirect('https://g.page/r/CWfsdA33NR1BEBM/review', 308);
}

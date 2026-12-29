import { CHANGELOG } from '../../data/changelog';
import { h, list } from '../dom';
import { MONTHS } from './home';

export default function page(): Node {
  return h('div', {}, h('div', { class: 'title' }, h('div', {}, h('h1', {}, ['What’s new', 'Có gì mới']), h('p', {}, ['What changed at the stall, day by day.', 'Sổ tay của sạp: ngày nào sửa gì, thêm gì đều ghi ở đây.']))),
    CHANGELOG.map(({ day, title, items }) => { const [y, m, d] = day.split('-').map(Number) as [number, number, number];
      return h('section', { class: 'block' }, h('p', { class: 'eyebrow' }, h('time', { datetime: day }, [`${d} ${MONTHS[m - 1]![0]} ${y}`, `Ngày ${d}/${m}/${y}`])), h('h2', {}, title), list(items)); }),
    h('p', {}, h('a', { class: 'btn', href: '#/' }, ['Back to the stall', 'Về lại sạp'])));
}

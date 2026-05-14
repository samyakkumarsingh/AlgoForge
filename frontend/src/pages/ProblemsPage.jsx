import React, { useState, useEffect, useMemo } from 'react'
import { useReactTable, getCoreRowModel, getSortedRowModel, getFilteredRowModel, getPaginationRowModel, flexRender } from '@tanstack/react-table'
import { getProblems, deleteProblem, createProblem } from '../services/api'
import Badge from '../components/ui/Badge'
import { Trash2, ExternalLink, Plus, Search, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react'
import toast from 'react-hot-toast'

const ProblemsPage = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [globalFilter, setGlobalFilter] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [sorting, setSorting] = useState([])
  const [form, setForm] = useState({ title: '', url: '', difficulty: 'EASY', platform: 'LeetCode', topicTags: '', timeTakenMinutes: '', confidenceRating: 3, notes: '' })

  const loadData = () => {
    setLoading(true)
    getProblems().then(r => setData(r.data)).catch(console.error).finally(() => setLoading(false))
  }
  useEffect(() => { loadData() }, [])

  const handleDelete = async (id) => {
    try { await deleteProblem(id); setData(d => d.filter(p => p.id !== id)); toast.success('Problem deleted') }
    catch { toast.error('Failed to delete') }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      const payload = { ...form, timeTakenMinutes: parseInt(form.timeTakenMinutes) || 0, confidenceRating: parseInt(form.confidenceRating) || 3 }
      await createProblem(payload)
      toast.success('Problem added!')
      setShowForm(false)
      setForm({ title: '', url: '', difficulty: 'EASY', platform: 'LeetCode', topicTags: '', timeTakenMinutes: '', confidenceRating: 3, notes: '' })
      loadData()
    } catch { toast.error('Failed to add problem') }
  }

  const columns = useMemo(() => [
    { accessorKey: 'title', header: 'Title', cell: ({ row }) => (
      <a href={row.original.url} target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors font-medium flex items-center gap-1.5">
        {row.original.title} <ExternalLink className="w-3 h-3 text-gray-500" />
      </a>
    )},
    { accessorKey: 'difficulty', header: 'Difficulty', cell: ({ getValue }) => <Badge type={getValue()} /> },
    { accessorKey: 'platform', header: 'Platform', cell: ({ getValue }) => <span className="text-gray-400 text-sm">{getValue()}</span> },
    { accessorKey: 'topicTags', header: 'Topics', cell: ({ getValue }) => (
      <div className="flex flex-wrap gap-1">
        {(getValue() || '').split(',').filter(Boolean).slice(0, 2).map(t => (
          <span key={t} className="text-[10px] bg-slate-700/60 text-gray-300 px-2 py-0.5 rounded-md">{t.trim()}</span>
        ))}
      </div>
    )},
    { accessorKey: 'confidenceRating', header: 'Confidence', cell: ({ getValue }) => {
      const v = getValue() || 0
      return <div className="flex gap-0.5">{[1,2,3,4,5].map(i => <div key={i} className={`w-2 h-2 rounded-full ${i <= v ? 'bg-blue-400' : 'bg-slate-700'}`} />)}</div>
    }},
    { accessorKey: 'solvedDate', header: 'Solved', cell: ({ getValue }) => <span className="text-xs text-gray-500">{getValue() ? new Date(getValue()).toLocaleDateString() : '-'}</span> },
    { id: 'actions', header: '', cell: ({ row }) => (
      <button onClick={() => handleDelete(row.original.id)} className="text-gray-500 hover:text-rose-400 transition-colors p-1 rounded-lg hover:bg-rose-500/10">
        <Trash2 className="w-4 h-4" />
      </button>
    )},
  ], [])

  const table = useReactTable({
    data, columns, state: { globalFilter, sorting }, onSortingChange: setSorting, onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getFilteredRowModel: getFilteredRowModel(), getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 15 } },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Problems</h1>
          <p className="text-gray-400 text-sm mt-1">{data.length} problems tracked</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Problem
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <form onSubmit={handleAdd} className="glass-card p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input className="input-field" placeholder="Title" required value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
          <input className="input-field" placeholder="URL" required value={form.url} onChange={e => setForm({...form, url: e.target.value})} />
          <select className="input-field" value={form.difficulty} onChange={e => setForm({...form, difficulty: e.target.value})}>
            <option value="EASY">Easy</option><option value="MEDIUM">Medium</option><option value="HARD">Hard</option>
          </select>
          <select className="input-field" value={form.platform} onChange={e => setForm({...form, platform: e.target.value})}>
            <option>LeetCode</option><option>Codeforces</option><option>GeeksForGeeks</option><option>HackerRank</option>
          </select>
          <input className="input-field" placeholder="Topics (comma-separated)" value={form.topicTags} onChange={e => setForm({...form, topicTags: e.target.value})} />
          <input className="input-field" type="number" placeholder="Time (min)" value={form.timeTakenMinutes} onChange={e => setForm({...form, timeTakenMinutes: e.target.value})} />
          <div className="md:col-span-3 flex gap-3">
            <button type="submit" className="btn-primary">Save Problem</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-ghost">Cancel</button>
          </div>
        </form>
      )}

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input className="input-field pl-10" placeholder="Search problems..." value={globalFilter} onChange={e => setGlobalFilter(e.target.value)} />
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              {table.getHeaderGroups().map(hg => (
                <tr key={hg.id} className="border-b border-slate-700/50">
                  {hg.headers.map(h => (
                    <th key={h.id} onClick={h.column.getToggleSortingHandler()} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-200 select-none">
                      <div className="flex items-center gap-1">
                        {flexRender(h.column.columnDef.header, h.getContext())}
                        {h.column.getCanSort() && <ArrowUpDown className="w-3 h-3" />}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map(row => (
                <tr key={row.id} className="border-b border-slate-700/30 hover:bg-slate-800/40 transition-colors">
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-5 py-3.5">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-700/50">
          <span className="text-xs text-gray-500">Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}</span>
          <div className="flex gap-2">
            <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="btn-ghost p-2 disabled:opacity-30"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="btn-ghost p-2 disabled:opacity-30"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProblemsPage

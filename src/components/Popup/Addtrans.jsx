import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"]

export function AddTransactionDialog({ open, onOpenChange, onAdd }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)

    const rawAmount = parseFloat(formData.get("amount"))
    const type = formData.get("type")

   onAdd?.({
    id: crypto.randomUUID(),
    date: formData.get("date"),
    type,
    description: formData.get("description"),
    category: formData.get("category"),
    amount: type === "Debit" ? -Math.abs(rawAmount) : Math.abs(rawAmount),
  })

  e.target.reset()
  onOpenChange(false)
}
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-sm bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100 border-gray-200 dark:border-slate-700">
          <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add Transaction</DialogTitle>
            <DialogDescription>
              Enter the details of your transaction below.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Field>
            <Label htmlFor="date" className="text-gray-800 dark:text-gray-200">                 
                   Date</Label>             
                 <Input
                  id="date"
                  name="date"
                  type="date"
                  required
                  className="bg-white dark:bg-slate-800 text-gray-900 dark:text-white border-gray-300 dark:border-slate-600"
                />
            </Field>
            <Field>
  <Label htmlFor="category" className="text-gray-800 dark:text-gray-200">
    Category
  </Label>

  <select
    id="category"
    name="category"
    required
    className="w-full h-10 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white px-3 text-sm outline-none"
  >
    <option value="" className="bg-white text-black">
      Select category
    </option>

    {CATEGORIES.map((cat) => (
      <option
        key={cat}
        value={cat}
        className="bg-white text-gray-900"
      >
        {cat}
      </option>
    ))}
  </select>
</Field>
            <Field>
              <Label htmlFor="description" className="text-gray-800 dark:text-gray-200">Description</Label>
              <Input
                 id="description"
                 name="description"
                 placeholder="e.g. Grocery shopping"
                 required
                 className="bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-300 dark:border-slate-600"
                 />
            </Field>

            <Field>
              <Label htmlFor="category" className="text-gray-800 dark:text-gray-200">Category</Label>
              <select
                id="category"
                name="category"
                required
                className="w-full h-9 rounded-md border border-input bg-white px-3 text-sm shadow-xs dark:bg-input/30"
              >
                <option value="">Select category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select> 
            </Field>

            <Field>
              <Label htmlFor="amount" className="text-gray-800 dark:text-gray-200">Amount</Label>
              <Input
                  id="amount"
                  name="amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  required
                  className="bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-300 dark:border-slate-600"
               />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Add Transaction</Button>
          </DialogFooter>
          </form>
        </DialogContent>
    </Dialog>
  )
}
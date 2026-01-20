const PasswordChecks = ({ checks }: { checks: Record<string, boolean> }) => {
  return (<ul className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
    <li className="flex items-center gap-2">
      <span
        className={`h-3 w-3 rounded-full border ${checks.hasSpecial ? "border-emerald-500 bg-emerald-500" : "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"}`}
      />
      At least 1 special character
    </li>
    <li className="flex items-center gap-2">
      <span
        className={`h-3 w-3 rounded-full border ${checks.hasUppercase ? "border-emerald-500 bg-emerald-500" : "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"}`}
      />
      At least 1 uppercase letter
    </li>
    <li className="flex items-center gap-2">
      <span
        className={`h-3 w-3 rounded-full border ${checks.hasNumber ? "border-emerald-500 bg-emerald-500" : "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"}`}
      />
      At least 1 number
    </li>
    <li className="flex items-center gap-2">
      <span
        className={`h-3 w-3 rounded-full border ${checks.lengthOk ? "border-emerald-500 bg-emerald-500" : "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"}`}
      />
      Min 8 characters
    </li>
  </ul>)
}

export default PasswordChecks;
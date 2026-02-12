import { useState } from "react";
import { Search, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Lead {
  company: string;
  source: string;
}

const API_URL = "http://127.0.0.1:8000/prospect";

const ProspectingSection = () => {
  const [city, setCity] = useState("Bangalore");
  const [clinicType, setClinicType] = useState("general");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);
  const [showJson, setShowJson] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    setSearched(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setLeads(data.result);
    } catch (err: any) {
      setError(err.message || "Failed to fetch leads");
      setLeads([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-lg border border-border bg-card shadow-card">
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10">
            <Search className="h-3.5 w-3.5 text-primary" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">
            Prospecting Agent – Lead Discovery
          </h2>
          <span className="ml-2 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
            Active
          </span>
        </div>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-[280px_1fr]">
        {/* Filters */}
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              City
            </label>
            <Input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Clinic Type
            </label>
            <Select value={clinicType} onValueChange={setClinicType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">General Dentistry</SelectItem>
                <SelectItem value="orthodontics">Orthodontics</SelectItem>
                <SelectItem value="cosmetic">Cosmetic Dentistry</SelectItem>
                <SelectItem value="pediatric">Pediatric Dentistry</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            className="w-full"
            onClick={handleSearch}
            disabled={loading || !city.trim()}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Searching…
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Find Leads
              </>
            )}
          </Button>
        </div>

        {/* Results */}
        <div className="min-h-[200px]">
          {error && (
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
              {error}
            </div>
          )}

          {!searched && !loading && (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Enter a city and click "Find Leads" to discover dental clinics.
            </div>
          )}

          {searched && !loading && !error && leads.length === 0 && (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              No leads found yet. Try a different city.
            </div>
          )}

          {leads.length > 0 && (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-lg border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                        Clinic Name
                      </th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                        Source
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, i) => (
                      <tr
                        key={i}
                        className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                      >
                        <td className="px-4 py-3 font-medium text-foreground">
                          {lead.company}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              lead.source === "db"
                                ? "bg-primary/10 text-primary"
                                : "bg-secondary/10 text-secondary"
                            }`}
                          >
                            {lead.source === "db" ? "Database" : "Web"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowJson(!showJson)}
              >
                {showJson ? (
                  <ChevronUp className="mr-2 h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="mr-2 h-3.5 w-3.5" />
                )}
                View JSON Output
              </Button>

              {showJson && (
                <pre className="max-h-48 overflow-auto rounded-lg bg-muted p-4 text-xs text-foreground">
                  {JSON.stringify(leads, null, 2)}
                </pre>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProspectingSection;

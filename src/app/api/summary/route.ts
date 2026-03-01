import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

function getMonthRange(): { from: string; to: string } {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return {
    from: `${y}-${m}-01`,
    to: `${y}-${m}-${String(now.getDate()).padStart(2, "0")}`,
  };
}

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[api/summary][GET] Unauthorized request");
    }
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const { from: defaultFrom, to: defaultTo } = getMonthRange();
  const rangeFrom = from ?? defaultFrom;
  const rangeTo = to ?? defaultTo;

  if (process.env.NODE_ENV !== "production") {
    console.log("[api/summary][GET] incoming", {
      userId: user.id,
      from: rangeFrom,
      to: rangeTo,
    });
  }

  const { data: rows, error } = await supabase
    .from("transactions")
    .select("type, amount_bhd")
    .eq("user_id", user.id)
    .gte("date_iso", rangeFrom)
    .lte("date_iso", rangeTo);

  if (error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/summary][GET] error", { userId: user.id, error });
    }
    return NextResponse.json(
      { error: "Failed to fetch summary" },
      { status: 500 }
    );
  }

  let total_income = 0;
  let total_expense = 0;
  for (const r of rows ?? []) {
    const amount = Number(r.amount_bhd);
    if (r.type === "income") total_income += amount;
    else total_expense += amount;
  }
  const balance = total_income - total_expense;

  const payload = {
    total_income: Math.round(total_income * 1000) / 1000,
    total_expense: Math.round(total_expense * 1000) / 1000,
    balance: Math.round(balance * 1000) / 1000,
    from: rangeFrom,
    to: rangeTo,
  };

  if (process.env.NODE_ENV !== "production") {
    console.log("[api/summary][GET] success", {
      userId: user.id,
      total_income: payload.total_income,
      total_expense: payload.total_expense,
      balance: payload.balance,
    });
  }

  return NextResponse.json(payload);
}

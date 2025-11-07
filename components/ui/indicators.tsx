import React from "react";
import { Card, CardContent } from "./card";

interface IndicatorsProps {
  title: string;
  value: number;
  icon: React.ReactNode;
}

export const Indicators = ({ title, value, icon }: IndicatorsProps) => {
  return (
    <Card>
      <CardContent className='p-4'>
        <div className='flex flex-col'>
          <p className='text-md font-medium text-muted-foreground'>{title}</p>
          <div className='flex items-center justify-between pr-2'>
            <h2 className='text-2xl font-semibold mt-1'>{value}</h2>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { 
  CheckCircle, 
  Clock, 
  XCircle, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Palette,
  Sticker,
  Package,
  MoreHorizontal,
  Eye
} from 'lucide-react';

const statsData = [
  {
    title: "Successful Orders",
    value: "124",
    delta: "+12",
    trend: "up",
    icon: CheckCircle,
    color: "text-green-600"
  },
  {
    title: "Pending Orders", 
    value: "7",
    delta: "+3",
    trend: "up",
    icon: Clock,
    color: "text-amber-600"
  },
  {
    title: "Cancelled Orders",
    value: "3",
    delta: "-2",
    trend: "down", 
    icon: XCircle,
    color: "text-red-600"
  },
  {
    title: "Total Spent",
    value: "৳85,240",
    delta: "+৳12,450",
    trend: "up",
    icon: DollarSign,
    color: "text-blue-600"
  }
];

const recentOrders = [
  {
    id: "ORD-001",
    date: "Dec 14",
    items: "3 items",
    amount: "৳2,450",
    status: "Successful"
  },
  {
    id: "ORD-002", 
    date: "Dec 13",
    items: "1 item",
    amount: "৳890",
    status: "Pending"
  },
  {
    id: "ORD-003",
    date: "Dec 12", 
    items: "5 items",
    amount: "৳4,200",
    status: "Successful"
  },
  {
    id: "ORD-004",
    date: "Dec 10",
    items: "2 items", 
    amount: "৳1,650",
    status: "Cancelled"
  },
  {
    id: "ORD-005",
    date: "Dec 9",
    items: "1 item",
    amount: "৳750",
    status: "Successful"
  },
  {
    id: "ORD-006",
    date: "Dec 8",
    items: "4 items",
    amount: "৳3,100",
    status: "Pending"
  }
];

const quickActions = [
  {
    title: "Customize",
    description: "Create your own design",
    icon: Palette,
    color: "bg-blue-600 hover:bg-blue-700"
  },
  {
    title: "Order DTF Sticker", 
    description: "Quick DTF sticker order",
    icon: Sticker,
    color: "bg-green-600 hover:bg-green-700"
  },
  {
    title: "Design Pack Library",
    description: "Browse design collections", 
    icon: Package,
    color: "bg-purple-600 hover:bg-purple-700"
  }
];

export function Dashboard() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Successful':
        return <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">Successful</Badge>;
      case 'Pending':
        return <Badge variant="default" className="bg-amber-100 text-amber-800 border-amber-200">Pending</Badge>;
      case 'Cancelled':
        return <Badge variant="default" className="bg-red-100 text-red-800 border-red-200">Cancelled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Actions Highlight Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900 dark:text-blue-100">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              
              return (
                <Button
                  key={index}
                  className={`h-auto p-6 flex flex-col items-center gap-3 text-white ${action.color} shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105`}
                >
                  <Icon className="h-8 w-8" />
                  <div className="text-center">
                    <div className="font-semibold text-lg">{action.title}</div>
                    <div className="text-sm opacity-90 mt-1">
                      {action.description}
                    </div>
                  </div>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <Card key={index} className="transition-all hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="flex items-center gap-1 mt-1">
                  <TrendIcon className={`h-3 w-3 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                  <span className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.delta}
                  </span>
                  <span className="text-sm text-muted-foreground">vs last month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Orders Section */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id} className="hover:bg-muted/50 cursor-pointer">
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>{order.items}</TableCell>
                  <TableCell>{order.amount}</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
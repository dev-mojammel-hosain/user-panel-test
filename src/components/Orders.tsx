import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { cn } from './ui/utils';
import { format } from 'date-fns';
import {
  Search,
  Eye,
  Filter,
  CalendarIcon,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  MapPin,
  ChevronRight
} from 'lucide-react';

interface Order {
  id: string;
  date: string;
  items: {
    name: string;
    quantity: number;
    image: string;
  }[];
  amount: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  shippingAddress: string;
  timeline: {
    status: string;
    date: string;
    completed: boolean;
  }[];
}

const ordersData: Order[] = [
  {
    id: "ORD-001",
    date: "2024-12-14",
    items: [
      { name: "Abstract Gradient Sticker", quantity: 2, image: "https://images.unsplash.com/photo-1753024678878-08d0e424a83b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRlc2lnbiUyMHBhdHRlcm4lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTc4Njc5MzZ8MA&ixlib=rb-4.1.0&q=80&w=100" },
      { name: "Geometric Pattern DTF", quantity: 1, image: "https://images.unsplash.com/photo-1714718085992-07ff9ec410eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJucyUyMG1vZGVybiUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=100" }
    ],
    amount: "৳2,450",
    status: "Delivered",
    shippingAddress: "House 123, Road 45, Dhanmondi, Dhaka 1205",
    timeline: [
      { status: "Order Placed", date: "Dec 14, 2024", completed: true },
      { status: "Processing", date: "Dec 14, 2024", completed: true },
      { status: "Shipped", date: "Dec 15, 2024", completed: true },
      { status: "Delivered", date: "Dec 16, 2024", completed: true }
    ]
  },
  {
    id: "ORD-002",
    date: "2024-12-13",
    items: [
      { name: "Minimalist Design Pack", quantity: 1, image: "https://images.unsplash.com/photo-1680782341949-c304e09afc3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZ3JhcGhpYyUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5NDF8MA&ixlib=rb-4.1.0&q=80&w=100" }
    ],
    amount: "৳890",
    status: "Shipped",
    shippingAddress: "House 123, Road 45, Dhanmondi, Dhaka 1205",
    timeline: [
      { status: "Order Placed", date: "Dec 13, 2024", completed: true },
      { status: "Processing", date: "Dec 13, 2024", completed: true },
      { status: "Shipped", date: "Dec 14, 2024", completed: true },
      { status: "Delivered", date: "Expected Dec 17, 2024", completed: false }
    ]
  },
  {
    id: "ORD-003",
    date: "2024-12-12",
    items: [
      { name: "Trendy Pattern Collection", quantity: 3, image: "https://images.unsplash.com/photo-1579268351204-346bc5d22f6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjBwYXR0ZXJuJTIwZGVzaWdufGVufDF8fHx8MTc1Nzg2Nzk0NHww&ixlib=rb-4.1.0&q=80&w=100" },
      { name: "Abstract Design Bundle", quantity: 2, image: "https://images.unsplash.com/photo-1753024678878-08d0e424a83b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRlc2lnbiUyMHBhdHRlcm4lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTc4Njc5MzZ8MA&ixlib=rb-4.1.0&q=80&w=100" }
    ],
    amount: "৳4,200",
    status: "Processing",
    shippingAddress: "House 123, Road 45, Dhanmondi, Dhaka 1205",
    timeline: [
      { status: "Order Placed", date: "Dec 12, 2024", completed: true },
      { status: "Processing", date: "Dec 12, 2024", completed: true },
      { status: "Shipped", date: "Expected Dec 15, 2024", completed: false },
      { status: "Delivered", date: "Expected Dec 18, 2024", completed: false }
    ]
  },
  {
    id: "ORD-004",
    date: "2024-12-10",
    items: [
      { name: "Custom DTF Design", quantity: 1, image: "https://images.unsplash.com/photo-1714718085992-07ff9ec410eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJucyUyMG1vZGVybiUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=100" },
      { name: "Sticker Pack", quantity: 1, image: "https://images.unsplash.com/photo-1680782341949-c304e09afc3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZ3JhcGhpYyUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5NDF8MA&ixlib=rb-4.1.0&q=80&w=100" }
    ],
    amount: "৳1,650",
    status: "Cancelled",
    shippingAddress: "House 123, Road 45, Dhanmondi, Dhaka 1205",
    timeline: [
      { status: "Order Placed", date: "Dec 10, 2024", completed: true },
      { status: "Processing", date: "Dec 10, 2024", completed: false },
      { status: "Cancelled", date: "Dec 11, 2024", completed: true }
    ]
  },
  {
    id: "ORD-005",
    date: "2024-12-09",
    items: [
      { name: "Premium Design Set", quantity: 1, image: "https://images.unsplash.com/photo-1579268351204-346bc5d22f6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjBwYXR0ZXJuJTIwZGVzaWdufGVufDF8fHx8MTc1Nzg2Nzk0NHww&ixlib=rb-4.1.0&q=80&w=100" }
    ],
    amount: "৳750",
    status: "Delivered",
    shippingAddress: "House 123, Road 45, Dhanmondi, Dhaka 1205",
    timeline: [
      { status: "Order Placed", date: "Dec 9, 2024", completed: true },
      { status: "Processing", date: "Dec 9, 2024", completed: true },
      { status: "Shipped", date: "Dec 10, 2024", completed: true },
      { status: "Delivered", date: "Dec 11, 2024", completed: true }
    ]
  },
  {
    id: "ORD-006",
    date: "2024-12-08",
    items: [
      { name: "Artistic Collection", quantity: 2, image: "https://images.unsplash.com/photo-1753024678878-08d0e424a83b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRlc2lnbiUyMHBhdHRlcm4lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTc4Njc5MzZ8MA&ixlib=rb-4.1.0&q=80&w=100" },
      { name: "Modern Graphics", quantity: 2, image: "https://images.unsplash.com/photo-1714718085992-07ff9ec410eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJucyUyMG1vZGVybiUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=100" }
    ],
    amount: "৳3,100",
    status: "Pending",
    shippingAddress: "House 123, Road 45, Dhanmondi, Dhaka 1205",
    timeline: [
      { status: "Order Placed", date: "Dec 8, 2024", completed: true },
      { status: "Processing", date: "Expected Dec 15, 2024", completed: false },
      { status: "Shipped", date: "Expected Dec 16, 2024", completed: false },
      { status: "Delivered", date: "Expected Dec 19, 2024", completed: false }
    ]
  }
];

export function Orders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined
  });
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const statusOptions = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const filteredOrders = ordersData.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    
    let matchesDate = true;
    if (dateRange.from && dateRange.to) {
      const orderDate = new Date(order.date);
      matchesDate = orderDate >= dateRange.from && orderDate <= dateRange.to;
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'Pending': { color: 'bg-amber-100 text-amber-800 border-amber-200', icon: Clock },
      'Processing': { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: Package },
      'Shipped': { color: 'bg-purple-100 text-purple-800 border-purple-200', icon: Truck },
      'Delivered': { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle },
      'Cancelled': { color: 'bg-red-100 text-red-800 border-red-200', icon: XCircle }
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    const Icon = config?.icon || Clock;

    return (
      <Badge variant="default" className={config?.color || 'bg-gray-100 text-gray-800 border-gray-200'}>
        <Icon className="w-3 h-3 mr-1" />
        {status}
      </Badge>
    );
  };

  const getTimelineIcon = (status: string, completed: boolean) => {
    if (status === 'Cancelled') return XCircle;
    if (!completed) return Clock;
    
    switch (status) {
      case 'Order Placed': return CheckCircle;
      case 'Processing': return Package;
      case 'Shipped': return Truck;
      case 'Delivered': return MapPin;
      default: return CheckCircle;
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Order Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by Order ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map(status => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full md:w-60 justify-start text-left">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateRange.from ? (
                    dateRange.to ? (
                      <>
                        {format(dateRange.from, "LLL dd")} -{" "}
                        {format(dateRange.to, "LLL dd")}
                      </>
                    ) : (
                      format(dateRange.from, "LLL dd, y")
                    )
                  ) : (
                    <span>Pick a date range</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={dateRange.from}
                  selected={dateRange}
                  onSelect={(range) => setDateRange(range || { from: undefined, to: undefined })}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Your Orders ({filteredOrders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader className="sticky top-0 bg-background">
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Items/Preview</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-20">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{format(new Date(order.date), 'MMM dd, yyyy')}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        {order.items.slice(0, 3).map((item, idx) => (
                          <ImageWithFallback
                            key={idx}
                            src={item.image}
                            alt={item.name}
                            className="w-8 h-8 rounded border-2 border-background object-cover"
                          />
                        ))}
                        {order.items.length > 3 && (
                          <div className="w-8 h-8 rounded bg-muted border-2 border-background flex items-center justify-center text-xs">
                            +{order.items.length - 3}
                          </div>
                        )}
                      </div>
                      <span className="text-sm">
                        {order.items.reduce((total, item) => total + item.quantity, 0)} item{order.items.length > 1 ? 's' : ''}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{order.amount}</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell>
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(order)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </SheetTrigger>
                      <SheetContent className="w-full sm:max-w-lg">
                        <SheetHeader>
                          <SheetTitle>Order Details - {order.id}</SheetTitle>
                        </SheetHeader>
                        
                        {selectedOrder && (
                          <div className="mt-6 space-y-6">
                            {/* Order Summary */}
                            <div className="space-y-4">
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="text-sm text-muted-foreground">Order Date</p>
                                  <p className="font-medium">{format(new Date(selectedOrder.date), 'MMMM dd, yyyy')}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm text-muted-foreground">Total Amount</p>
                                  <p className="text-lg font-semibold">{selectedOrder.amount}</p>
                                </div>
                              </div>
                              
                              <div>
                                <p className="text-sm text-muted-foreground mb-2">Status</p>
                                {getStatusBadge(selectedOrder.status)}
                              </div>
                            </div>

                            {/* Items List */}
                            <div>
                              <h4 className="font-medium mb-3">Items Ordered</h4>
                              <div className="space-y-3">
                                {selectedOrder.items.map((item, idx) => (
                                  <div key={idx} className="flex items-center gap-3 p-3 border rounded-lg">
                                    <ImageWithFallback
                                      src={item.image}
                                      alt={item.name}
                                      className="w-12 h-12 rounded object-cover"
                                    />
                                    <div className="flex-1">
                                      <p className="font-medium text-sm">{item.name}</p>
                                      <p className="text-xs text-muted-foreground">Quantity: {item.quantity}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Shipping Address */}
                            <div>
                              <h4 className="font-medium mb-2">Shipping Address</h4>
                              <div className="p-3 bg-muted rounded-lg">
                                <p className="text-sm">{selectedOrder.shippingAddress}</p>
                              </div>
                            </div>

                            {/* Order Timeline */}
                            <div>
                              <h4 className="font-medium mb-3">Order Timeline</h4>
                              <div className="space-y-3">
                                {selectedOrder.timeline.map((step, idx) => {
                                  const Icon = getTimelineIcon(step.status, step.completed);
                                  return (
                                    <div key={idx} className="flex items-center gap-3">
                                      <div className={cn(
                                        "w-8 h-8 rounded-full flex items-center justify-center",
                                        step.completed 
                                          ? step.status === 'Cancelled' 
                                            ? "bg-red-100 text-red-600" 
                                            : "bg-green-100 text-green-600"
                                          : "bg-muted text-muted-foreground"
                                      )}>
                                        <Icon className="w-4 h-4" />
                                      </div>
                                      <div className="flex-1">
                                        <p className={cn(
                                          "text-sm font-medium",
                                          step.completed ? "text-foreground" : "text-muted-foreground"
                                        )}>
                                          {step.status}
                                        </p>
                                        <p className="text-xs text-muted-foreground">{step.date}</p>
                                      </div>
                                      {idx < selectedOrder.timeline.length - 1 && (
                                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        )}
                      </SheetContent>
                    </Sheet>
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
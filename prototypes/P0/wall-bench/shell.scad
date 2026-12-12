// Core volume study, mm. Front at y=0. Loose drop-in lid beside body.
$fn=48;
difference(){
 cube([72,72,34]);
 translate([2,2,2])cube([68,68,34]);
 translate([36,3,21])rotate([90,0,0])cylinder(d=20,h=5);
 translate([29,69,6])cube([14,4,7]);
 for(i=[0:6])translate([-1,15+6*i,16])cube([74,3,13]);
}
translate([80,0,0])difference(){
 union(){cube([72,72,2]);translate([2.4,2.4,2])difference(){
 cube([67.2,67.2,2]);translate([2,2,-1])cube([63.2,63.2,4]);}}
 translate([36,47,-1])cylinder(d=9,h=5);
 for(i=[-3:3])translate([19,20+i*3,-1])cube([34,1.5,4]);
}

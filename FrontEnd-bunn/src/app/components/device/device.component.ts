import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Device } from '../../entity/device.model';
import { DeviceService } from '../../services/device.service';

@Component({
  selector: 'app-device',
  templateUrl: './device.component.html',
  styleUrls: ['./device.component.css']
})
export class DeviceComponent implements OnInit {
  devices: Device[] = [];
  createDeviceForm: FormGroup;
  updateDeviceForm: FormGroup;
  isUpdating: boolean = false;
  currentDeviceId: number | null = null;

  constructor(
    private deviceService: DeviceService,
    private fb: FormBuilder
  ) {
    this.createDeviceForm = this.fb.group({
      description: ['', Validators.required],
      address: ['', Validators.required],
      maxHourlyConsumption: ['', Validators.required]
    });

    this.updateDeviceForm = this.fb.group({
      description: ['', Validators.required],
      address: ['', Validators.required],
      maxHourlyConsumption: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.getDevices();
  }


  getDevices(): void {
    this.deviceService.getDevices().subscribe(
      (data) => { this.devices = data; },
      (error) => { console.error('Error fetching devices:', error); }
    );
  }


  createDevice(): void {
    if (this.createDeviceForm.valid) {
      const newDevice: Device = this.createDeviceForm.value;
      this.deviceService.insertDevice(newDevice).subscribe(
        (deviceId) => {
          console.log('Device created with ID:', deviceId);
          this.getDevices();
          this.createDeviceForm.reset();
        },
        (error) => { console.error('Error creating device:', error); }
      );
    }
  }


  prepareUpdateDevice(device: Device): void {
    this.isUpdating = true;
    this.currentDeviceId = device.id;
    this.updateDeviceForm.patchValue({
      description: device.description,
      address: device.address,
      maxHourlyConsumption: device.maxHourlyConsumption
    });
  }


  updateDevice(): void {
    if (this.updateDeviceForm.valid && this.currentDeviceId !== null) {
      const updatedDevice: Device = this.updateDeviceForm.value;
      this.deviceService.updateDevice(this.currentDeviceId, updatedDevice).subscribe(
        () => {
          console.log('Device updated');
          this.getDevices();
          this.cancelUpdate();
        },
        (error) => { console.error('Error updating device:', error); }
      );
    }
  }


  deleteDevice(id: number): void {
    this.deviceService.deleteDevice(id).subscribe(
      () => {
        console.log('Device deleted');
        this.getDevices();
      },
      (error) => { console.error('Error deleting device:', error); }
    );
  }


  cancelUpdate(): void {
    this.isUpdating = false;
    this.currentDeviceId = null;
    this.updateDeviceForm.reset();
  }
}

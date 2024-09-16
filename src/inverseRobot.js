'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const obj = {};

  for (const key in robot) {
    const el = robot[key];

    obj[el] = key;
  }

  if (Object.keys(obj).length !== Object.keys(robot).length) {
    return null;
  }

  return obj;
}

module.exports = inverseRobot;

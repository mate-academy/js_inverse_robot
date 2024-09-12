'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverseObj = {};
  const keys = Object.keys(robot);
  const values = Object.values(robot);

  for (let i = 0; i < keys.length; i++) {
    inverseObj[values[i]] = keys[i];
  }

  if (Object.values(inverseObj).length === keys.length) {
    return inverseObj;
  } else {
    return null;
  }
}

module.exports = inverseRobot;
